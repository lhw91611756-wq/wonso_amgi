원소 암기핑 PWA 설치 안내

[포함 파일]
- index.html: 사용자가 제공한 원소 암기 프로그램을 PWA용으로 통합한 파일
- manifest.json: 앱 이름, 아이콘, 실행 형태 설정
- sw.js: 오프라인 캐시
- icons/: 192px 및 512px 앱 아이콘

[GitHub Pages 배포]
1. GitHub에서 새 Public 저장소를 만든다. 예: wonsomyeongping
2. 이 폴더 안의 index.html, manifest.json, sw.js, icons 폴더를 저장소 최상위에 업로드한다.
3. 저장소 Settings > Pages > Build and deployment에서 Deploy from a branch를 선택한다.
4. Branch는 main, Folder는 /(root)로 지정하고 Save를 누른다.
5. 배포 완료 후 https://사용자명.github.io/wonsomyeongping/ 형태의 주소를 연다.
6. Android Chrome에서 주소를 열고 메뉴(⋮) > 앱 설치 또는 홈 화면에 추가를 선택한다.

[업데이트]
HTML 또는 앱 파일을 수정한 뒤 sw.js의 CACHE_NAME을 v1에서 v2 등으로 올리면 캐시 갱신이 명확해진다.

[저장 데이터]
정답, 전체 문항 수, 연속 정답은 localStorage에 저장된다. 브라우저 데이터 삭제 또는 사이트 데이터 초기화 시 통계도 삭제될 수 있다.

[주의]
PWA는 HTTPS 환경에서 설치/서비스 워커가 정상 동작한다. GitHub Pages는 HTTPS를 지원한다.
