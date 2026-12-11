#!/usr/bin/env python3
"""
Vérification d'intégrité du site (à lancer sur TON ordinateur, pas sur Free).

Pourquoi : une attaque de la chaîne d'approvisionnement ajoute du code à un script
« de confiance » sans que le site ne change côté propriétaire. Free ne permet pas de
surveiller ça. Ce script compare ce qui est EN LIGNE avec ce que tu as déployé.

Il vérifie :
  1. que chaque fichier en ligne a la même empreinte SHA-256 que ta copie de référence ;
  2. que chaque page garde une politique de sécurité (CSP) stricte ;
  3. qu'aucune page ne charge de script, d'iframe ou de formulaire venu d'ailleurs
     (seul Google Tag Manager est toléré), et qu'il n'y a pas de script écrit dans la page.

Usage (Python 3.8+, aucune installation) :
  python verifier_site.py generer  <dossier_du_site>      -> écrit empreintes.json
  python verifier_site.py verifier <adresse_du_site> [empreintes.json]

Exemple :
  python verifier_site.py verifier https://bourletboris.pages-perso.free.fr

Important : envoie tes fichiers en mode BINAIRE dans ton client FTP, sinon les fins de
ligne peuvent changer et les empreintes ne correspondront plus.
"""
import hashlib, json, os, re, sys, urllib.request, urllib.error
from html.parser import HTMLParser
from urllib.parse import urljoin, urlparse

ICI = os.path.dirname(os.path.abspath(__file__))
MANIFESTE = os.path.join(ICI, 'empreintes.json')
HOTES_TOLERES = {'www.googletagmanager.com'}
INTERDITS_CSP = ("'unsafe-eval'", "'unsafe-inline'", "'strict-dynamic'")
EXCLUS = ('outils/', 'CHANGELOG.md')


def sha(b):
    return hashlib.sha256(b).hexdigest()


def generer(dossier):
    fichiers, pages_csp = {}, []
    for racine, _, noms in os.walk(dossier):
        for n in noms:
            chemin = os.path.join(racine, n)
            rel = os.path.relpath(chemin, dossier).replace(os.sep, '/')
            if rel.startswith(EXCLUS) or rel in EXCLUS or n.startswith('.'):
                continue
            with open(chemin, 'rb') as f:
                data = f.read()
            fichiers[rel] = sha(data)
            if rel.endswith('.html') and b'Content-Security-Policy' in data:
                pages_csp.append(rel)
    with open(MANIFESTE, 'w', encoding='utf8') as f:
        json.dump({'fichiers': dict(sorted(fichiers.items())), 'pages_csp': sorted(pages_csp)}, f, indent=1, ensure_ascii=False)
    print(f'{len(fichiers)} fichiers enregistrés, dont {len(pages_csp)} pages avec CSP -> {MANIFESTE}')


class Analyse(HTMLParser):
    def __init__(self):
        super().__init__()
        self.csp = None
        self.problemes = []
        self._script_src = False
        self._script_json = False

    def handle_starttag(self, tag, a):
        a = {k: (v or '') for k, v in a}
        if tag == 'meta' and a.get('http-equiv', '').lower() == 'content-security-policy':
            self.csp = a.get('content', '')
        if tag == 'script':
            if a.get('src'):
                self.verifier_url('script', a['src'])
                self._script_src = True
            elif a.get('type', '') != 'application/ld+json':
                self.problemes.append('script écrit directement dans la page')
                self._script_json = False
            else:
                self._script_json = True
        if tag in ('iframe', 'frame', 'embed', 'object'):
            self.problemes.append(f'<{tag}> présent')
        if tag == 'form' and a.get('action'):
            self.problemes.append('formulaire avec une action : ' + a['action'])
        if tag == 'link' and 'stylesheet' in a.get('rel', '') and a.get('href'):
            self.verifier_url('feuille de style', a['href'])
        for k in a:
            if k.startswith('on'):
                self.problemes.append(f"attribut d'évènement {k}= sur <{tag}>")
            if k == 'style':
                self.problemes.append(f'attribut style sur <{tag}>')

    def verifier_url(self, genre, url):
        h = urlparse(url).netloc
        if h and h not in HOTES_TOLERES and not self.base_hote(h):
            self.problemes.append(f'{genre} externe : {url}')

    base = ''

    def base_hote(self, h):
        return h == self.base


def telecharger(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'verifier_site/1.0', 'Cache-Control': 'no-cache'})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def verifier(base, chemin_manifeste):
    if not base.endswith('/'):
        base += '/'
    with open(chemin_manifeste, encoding='utf8') as f:
        m = json.load(f)
    ecarts, absents, ok, alertes = [], [], 0, []
    for rel, attendu in m['fichiers'].items():
        try:
            data = telecharger(urljoin(base, rel.replace(' ', '%20')))
        except urllib.error.HTTPError as e:
            absents.append(f'{rel} (HTTP {e.code})')
            continue
        except Exception as e:  # réseau
            absents.append(f'{rel} ({e})')
            continue
        if sha(data) != attendu:
            ecarts.append(rel)
        else:
            ok += 1
        if rel in m.get('pages_csp', []):
            an = Analyse()
            an.base = urlparse(base).netloc
            an.feed(data.decode('utf8', 'replace'))
            if not an.csp:
                alertes.append(f'{rel} : plus de CSP')
            else:
                if "script-src 'self'" not in an.csp:
                    alertes.append(f"{rel} : script-src n'est plus limité à 'self'")
                for mot in INTERDITS_CSP:
                    if mot in an.csp:
                        alertes.append(f'{rel} : la CSP contient {mot}')
            alertes += [f'{rel} : {p}' for p in an.problemes]
    print(f'{ok} fichier(s) identiques sur {len(m["fichiers"])}.')
    for x in ecarts:
        print('  ÉCART (contenu différent de ta référence) :', x)
    for x in absents:
        print('  ABSENT / ILLISIBLE :', x)
    for x in alertes:
        print('  ALERTE :', x)
    if ecarts or absents or alertes:
        print('\n=> À examiner. Si tu viens de publier une nouvelle version, régénère les empreintes (commande « generer »).')
        return 1
    print('=> Tout est conforme.')
    return 0


if __name__ == '__main__':
    if len(sys.argv) >= 3 and sys.argv[1] == 'generer':
        generer(sys.argv[2])
    elif len(sys.argv) >= 3 and sys.argv[1] == 'verifier':
        sys.exit(verifier(sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else MANIFESTE))
    else:
        print(__doc__)
        sys.exit(2)
