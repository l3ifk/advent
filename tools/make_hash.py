#!/usr/bin/env python3
"""Erzeugt die Prüf-Hashes für neue Antworten in riddles.js.

Die Normalisierung muss zu der in app.js passen:
kleinschreiben, ä/ö/ü/ß ersetzen, alles außer a-z und 0-9 entfernen.

Beispiel:
    python3 tools/make_hash.py Handtuch Frotteehandtuch
"""

import base64
import hashlib
import re
import sys


def normalize(text: str) -> str:
    text = text.lower().strip()
    for source, target in (("ä", "ae"), ("ö", "oe"), ("ü", "ue"), ("ß", "ss")):
        text = text.replace(source, target)
    return re.sub(r"[^a-z0-9]", "", text)


def main() -> None:
    answers = sys.argv[1:]
    if not answers:
        print(__doc__.strip())
        return

    hashes = []
    for answer in dict.fromkeys(answers):
        hashes.append(hashlib.sha256(normalize(answer).encode("utf-8")).hexdigest())

    reveal = base64.b64encode(answers[0][::-1].encode("utf-8")).decode("ascii")

    print("Antworten:", ", ".join(dict.fromkeys(answers)))
    print('check:  ["' + '", "'.join(hashes) + '"]')
    print(f'reveal: "{reveal}"')


if __name__ == "__main__":
    main()
