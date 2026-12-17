import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from collector import parse_douyin_text, parse_weibo_rows, parse_baidu_sdata

# 2026-12-16 도우인 핫리스트 화면 텍스트 일부 (실제 수집본)
DOUYIN = """热点视频
人这一辈子，最该好好拥抱的，其实是自己
抖音热榜
习近平同美国总统特朗普举行会晤
Skydive会成为人类的贾维斯吗
1211.1万热度
我的年度总结是吃好玩好
1174.7万热度
我国成功发射一箭双星
1127.1万热度
4
一觉醒来抖音火花开花了
1081.5万热度
5
特朗普：愿向中国出口更多芯片
1026.8万热度
抖音热榜规则说明"""

def test_douyin():
    got = parse_douyin_text(DOUYIN)
    assert got[0] == ("Skydive会成为人类的贾维斯吗", "1211.1万")
    assert got[3] == ("一觉醒来抖音火花开花了", "1081.5万")
    assert len(got) == 5  # 열기 없는 고정 항목은 제외

def test_weibo():
    rows = [{"rank": "", "word": "习近平出席特朗普举行的晚宴", "heat": ""},
            {"rank": "1", "word": "特朗普突然结束发言说我要走了", "heat": "1177376"},
            {"rank": "6", "word": "复联5下线角色", "heat": "电影 361017"}]
    assert parse_weibo_rows(rows) == [("特朗普突然结束发言说我要走了", "1177376"), ("复联5下线角色", "361017")]

def test_baidu():
    html = '<html><!--s-data:{"data":{"cards":[{"content":[{"word":"置顶","isTop":true},{"word":"六大行集体发声","hotScore":"7712100","url":"https://www.baidu.com/s?wd=x"}]}]}}--></html>'
    assert parse_baidu_sdata(html) == [("六大行集体发声", "7712100", "https://www.baidu.com/s?wd=x")]


def test_parse_baidu_api_nested():
    from collector import parse_baidu_api
    data = {"data": {"cards": [{"content": [{"content": [
        {"word": "置顶", "isTop": True},
        {"word": "关键词一", "hotScore": 7809000, "url": "https://www.baidu.com/s?wd=1"},
        {"query": "关键词二", "hotScore": 7000000, "rawUrl": "https://www.baidu.com/s?wd=2"},
    ]}]}]}}
    assert parse_baidu_api(data) == [("关键词一", "7809000", "https://www.baidu.com/s?wd=1"), ("关键词二", "7000000", "https://www.baidu.com/s?wd=2")]
