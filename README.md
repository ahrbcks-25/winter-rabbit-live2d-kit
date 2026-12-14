# Winter Rabbit Live2D Kit

겨울 토끼 Live2D 제작 과정에서 사용한 **LangCore 리그 검사 도구**의 공개판입니다. 레이어로 구성한 모델을 연결하기 전에 `rig.json`의 캔버스 크기, 피벗, 파츠 구조와 클리핑 참조를 확인할 수 있습니다.

## 실행

Node.js 22.18 이상이 필요합니다. 설치할 npm 패키지는 없습니다.

```sh
npm run check -- examples/rig.json
npm run check -- path/to/rig.json
```

검사가 통과하면 캔버스 크기, 파츠 수, 리그 기능 목록을 출력합니다. 샘플은 단순 도형 좌표로 만든 매니페스트입니다. 이 도구는 JSON과 파츠 참조를 검사하며 이미지 파일을 열거나 캐릭터를 렌더링하지 않습니다.

## 오픈소스 활용 및 라이선스

[Misakago의 LangCore Live2D Studio](https://github.com/Misakago/langcore-live2d-studio)에서 가져온 매니페스트 파서, 레이어 불투명도 처리 및 관련 TypeScript 타입을 사용합니다. 제작 당시 기록된 기준 리비전은 `9c7edab88840c50ad5f070edcec38b06acd981e9`입니다. 이 공개판에 포함된 소스는 [GNU AGPL v3.0 only](LICENSE)로 제공합니다.

2026-12-14 공개판에서 LangCore 소스 중 리그 검사에 필요한 파일을 추렸고, 독립 실행형 검사 명령과 예제 매니페스트를 추가했습니다. 캐릭터 원화, 기존 캐릭터 팩, 참고 이미지 및 검수 영상의 이용 조건은 이 코드의 라이선스와 별개입니다.
