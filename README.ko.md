# openkapell.com

[English](README.md)

지금 들리는 소리가 어느 악기인지 눈으로 보면서 듣는 앱 [오픈카펠](https://github.com/openkapell/openkapell)의 첫 페이지입니다.

| 페이지 | 주소 |
|---|---|
| 홈(영어) | https://openkapell.com/ |
| 홈(한국어) | https://openkapell.com/ko/ |
| 출처와 조건 | https://openkapell.com/ko/credits/ |

서버도, 바깥 라이브러리도 없습니다. `site` 폴더의 파일이 전부입니다. `openkapell.com/birthday/`의 생일 페이지는 [따로 있는 저장소](https://github.com/openkapell/birthday)에 있습니다.

## 내 컴퓨터에서 열기

파일을 두 번 눌러서는 열리지 않습니다. `site` 폴더에서 아래를 실행하고 `http://localhost:8000/`을 여세요. 여기서는 생일 단추를 눌러도 열리는 것이 없습니다.

    python3 -m http.server 8000 --bind 127.0.0.1

## 개인정보

- 쿠키를 쓰지 않고, 기기에 아무것도 저장하지 않습니다.
- 생일 노래에 적은 이름은 주소의 `#` 뒤에 붙습니다. 이 부분은 서버로 가지 않습니다.
- 영상을 누를 때만 유튜브에 연결합니다.
- 방문 수는 Cloudflare Web Analytics로 셉니다. `openkapell.com`에서 페이지를 내보낼 때 Cloudflare가 넣습니다.

## 이용 조건

코드는 MIT(`LICENSE`), 글은 CC BY 4.0입니다. 악기 소리, 악보, 그림은 [출처와 조건](https://openkapell.com/ko/credits/)에 하나씩 적은 조건을 따릅니다.

— **Jiwoong · OpenKapell**
