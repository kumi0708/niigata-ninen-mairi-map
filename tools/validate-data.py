"""Check actual published annual data; no synthetic opening windows."""
import json,re,sys
from pathlib import Path
from datetime import datetime
root=Path(__file__).resolve().parent.parent
spots=json.loads((root/'data/2026-2027/spots.json').read_text())
assert isinstance(spots,list) and spots
municipalities=set('新潟市 長岡市 三条市 柏崎市 新発田市 小千谷市 加茂市 十日町市 見附市 村上市 燕市 糸魚川市 妙高市 五泉市 上越市 阿賀野市 佐渡市 魚沼市 南魚沼市 胎内市 聖籠町 弥彦村 田上町 阿賀町 出雲崎町 湯沢町 津南町 刈羽村 関川村 粟島浦村'.split())
ids=set(); counts={'spots':len(spots),'located':0,'seasonal':0,'night':0}
def source(s):
 assert s and re.match(r'^https?://',s['url']) and re.match(r'^2026-12-\d{2}$',s['checked']), s
night_start=datetime.fromisoformat('2026-12-31T20:00:00+09:00')
night_end=datetime.fromisoformat('2027-01-01T05:00:00+09:00')
for s in spots:
 assert s['id'] not in ids;ids.add(s['id'])
 assert s['municipality'] in municipalities and s['name']
 assert s.get('sources');[source(x) for x in s['sources']]
 if 'lat' in s or 'lon' in s:
  assert 36.6<=s['lat']<=38.7 and 137.5<=s['lon']<=140.2
  source(s['locationSource']);counts['located']+=1
 windows=[]
 for w in s.get('worship',[]):
  source(w['source']);a,b=map(datetime.fromisoformat,[w['start'],w['end']])
  assert a.utcoffset().total_seconds()==32400 and b.utcoffset().total_seconds()==32400
  assert a<b and 2026<=a.year<=2027 and 2026<=b.year<=2027
  windows.append((a,b))
 if windows: counts['seasonal']+=1
 if any(a<night_end and b>night_start for a,b in windows):counts['night']+=1
 for d in s.get('details',[]): assert d['label'] and d['value'];source(d['source'])
counts['municipalities']=len(set(s['municipality'] for s in spots))
print(counts);print('Without verified spot:',sorted(municipalities-set(s['municipality'] for s in spots)))
