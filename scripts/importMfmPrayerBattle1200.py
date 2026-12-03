from __future__ import annotations

import json
import re
from pathlib import Path
from zipfile import ZipFile
from xml.etree import ElementTree as ET

SOURCE = Path('/home/ubuntu/upload/MFM_Prayer_Battle_3_1200_Unique_MFM_Pentecostal_Prayers_FINAL.docx')
CORPUS = Path('/tmp/watchman-kjv')
OUTPUT = Path('shared/attachedMfmPrayerBattle1200.ts')
NS = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}


def normalize_book(value: str) -> str:
    value = value.lower().replace('.', '').strip()
    value = re.sub(r'^psalm(?:\s|$)', 'psalms ', value, count=1).strip()
    return re.sub(r'\s+', ' ', value).strip()


def load_paragraphs() -> list[str]:
    with ZipFile(SOURCE) as archive:
        root = ET.fromstring(archive.read('word/document.xml'))
    paragraphs = []
    for paragraph in root.findall('.//w:body/w:p', NS):
        text = ''.join(node.text or '' for node in paragraph.findall('.//w:t', NS)).strip()
        if text:
            paragraphs.append(text)
    return paragraphs


def load_corpus() -> dict[str, dict]:
    books = {}
    for path in CORPUS.glob('*.json'):
        if path.name == 'Books.json':
            continue
        book = json.loads(path.read_text(encoding='utf-8'))
        books[normalize_book(book['book'])] = book
    return books


def resolve_reference(reference: str, books: dict[str, dict]) -> str:
    match = re.match(r'^((?:\d\s+)?[A-Za-z ]+)\s+(\d+)(?::(\d+)(?:-(\d+))?)?$', reference.strip())
    if not match:
        raise ValueError(f'Invalid Scripture reference: {reference}')
    raw_book, first_number, start_text, end_text = match.groups()
    chapter_text = first_number if start_text else '1'
    start_text = start_text or first_number
    book = books.get(normalize_book(raw_book))
    if not book:
        raise ValueError(f'Missing Bible book for {reference}')
    chapter = next((item for item in book['chapters'] if int(item['chapter']) == int(chapter_text)), None)
    start = int(start_text)
    end = int(end_text or start_text)
    verses = [item for item in (chapter or {}).get('verses', []) if start <= int(item['verse']) <= end]
    if len(verses) != end - start + 1:
        raise ValueError(f'Missing canonical Scripture for {reference}')
    return ' '.join(re.sub(r'\s+', ' ', item['text']).strip() for item in verses)


def parse() -> list[dict]:
    paragraphs = load_paragraphs()
    headings = [index for index, text in enumerate(paragraphs) if re.match(r'^\d+\.\s+', text) and '[' not in text]
    if len(headings) != 40:
        raise ValueError(f'Expected 40 topic headings, found {len(headings)}')
    books = load_corpus()
    topics = []
    for topic_index, heading_index in enumerate(headings):
        end = headings[topic_index + 1] if topic_index + 1 < len(headings) else len(paragraphs)
        source_label = re.sub(r'^\d+\.\s+', '', paragraphs[heading_index]).strip()
        raw_points = [text for text in paragraphs[heading_index + 1:end] if '[' in text]
        if len(raw_points) != 30:
            raise ValueError(f'{source_label} has {len(raw_points)} points, expected 30')
        points = []
        for order, full_text in enumerate(raw_points, start=1):
            reference_match = re.search(r'\[([^\[\]]+)\]', full_text)
            if not reference_match:
                raise ValueError(f'Missing Scripture reference in {source_label}/{order}')
            reference = reference_match.group(1).strip()
            points.append({
                'order': order,
                'prayer': full_text,
                'scriptureReference': reference,
                'scriptureText': resolve_reference(reference, books),
            })
        topics.append({'sourceNumber': topic_index + 1, 'sourceLabel': source_label, 'points': points})
    return topics


def render(topics: list[dict]) -> str:
    payload = json.dumps(topics, ensure_ascii=False, indent=2)
    return '''// Exact source import from MFM_Prayer_Battle_3_1200_Unique_MFM_Pentecostal_Prayers_FINAL.docx.\n// Prayer text is intentionally preserved verbatim; do not rewrite, normalize, or personalize.\n\nexport type AttachedMfmPrayerBattleTopic = {\n  sourceNumber: number;\n  sourceLabel: string;\n  points: readonly {\n    order: number;\n    prayer: string;\n    scriptureReference: string;\n    scriptureText: string;\n  }[];\n};\n\nexport const attachedMfmPrayerBattleTopics = ''' + payload + ''' as const satisfies readonly AttachedMfmPrayerBattleTopic[];\n'''


if __name__ == '__main__':
    topics = parse()
    OUTPUT.write_text(render(topics), encoding='utf-8')
    print(json.dumps({
        'topics': len(topics),
        'points': sum(len(topic['points']) for topic in topics),
        'labels': [topic['sourceLabel'] for topic in topics],
        'first': topics[0]['points'][0]['prayer'],
        'last': topics[-1]['points'][-1]['prayer'],
    }, ensure_ascii=False, indent=2))
