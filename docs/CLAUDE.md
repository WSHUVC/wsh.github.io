# 디지털 트윈이란?
모든 설명에 앞서 이해하고 넘어가야 할 가장 중요한 개념이 있다.
Digital Twin(가상 쌍둥이)
이 DT라는 것은 대체 무엇인가?

이 디지털 트윈 기술이 완성된 세상을 상상해보자.

모든 물리적 공장은 가상의 공장과 1:1 매칭이 되어 동기화 되어있다. 
차이점은 단 하나, 가상 공장은 실체를 생산하지 않는다는 것 뿐이다. 
그 외에는 모든 것이 현실과 동일한 환경이라는 것이다.

이러한 가상 현실에서 AI가 현실 데이터를 기반으로 가상 공장에서 예측한다.
필요하다면 일부를 시뮬레이션 하거나 외부의 데이터도 끌어온다.
그렇게 되면 AI는 공장의 모든 과정에 있어서 
언제 설비의 수리가 필요한지, 
주요 고장 원인은 무엇인지, 
급하게 필요한 부품이나 원자재가 무엇이 될 것인지... 예측한다.
AI가 공장 운영의 주체가 되는 것이다,

더불어서 현실적인 이유로 하지 못하는 테스트도 부담없이 가능하다.
생산라인의 위치를 조금 바꾼다던지, 다관절로봇을 한대 추가해본다던지, 레일을 하나로 합쳐본다던지 등등
현실과 밀접한 연계성을 가진 환경을 원하는 만큼 수정하면서 시뮬레이션을 한다.

인간처럼 일하는 AI로봇들은 이러한 가상환경에서 기초적인 학습을 진행한 후에 현실로 나오게 된다.

그리고 이 사이클은 단일 디지털트윈 환경만이 아니라 생산 전체 주기에 걸쳐서 일어난다.
모든 생산 주기에 있는 가상 공장들은 서로 연합하여 가장 최적의 생산 효율을 달성해 나갈 수 있다...

이러한 디지털 트윈을 성공적으로 도입했다고 자랑하는 대표적인 기업이 하나 있다.
바로 테슬라.
테슬라가 기가팩토리라고 부르는 공장들은 모든 부품을 공장내에서 생산하기로 유명하다.
더해서 컨베이어벨트가 없기도 하다.
컨베이어 벨트는 생산을 위해서도 필요하지만 길고 긴 장벽이기도 하다.
테슬라는 이 벽에 바퀴를 달았다. AGV를 통해 변화에 유연한 생산라인을 구축해 놓은 것이다.
다시 말해서 공장의 생산라인을 최적화하거나 새로이 개편을 하고자 할 때 부담없는 구조가 된 것이다.
게다가 AGV는 기존의 컨베이어와는 다르게 기본적으로 실시간 데이터를 생산하기 까지 한다.

즉 디지털 트윈을 활용하기 가장 좋은 환경이라는 의미이다.

정리.
디지털 트윈은 어떤 특정 기술 하나만을 이야기 하는게 아니라 
앞서 이야기했던 가상 공장을 구현하고(모사), 실시간 데이터를 연동하고(관제), 예측, 학습, 적용, 연합 이 여섯 가지의 주요한 개념들과 이를 이루기 위한 개념들을 묶어놓은 단어다.

## 디지털 트윈에 필요한 것
그렇다면 디지털 트윈에 필요한 것들은 무엇일까.
여기서는 여섯 가지 핵심 개념 중 스튜디오가 직접 담당하는 모사와 관제, 그리고 이후 단계(예측, 학습, 적용, 연합)를 위해 필요한 부분에 대해 다룬다.

1. 가상 환경 (모사)
현실과 유사한 가상 공간을 구축하는 것. 이것이 곧 디지털 트윈의 "모사" 단계다.
왜 현실과 유사해야 하는가?
엔비디아가 옴니버스(레이트레이싱 기반 3D 엔진)위에서 Isaac Sim(로봇 학습 시뮬레이터)을 돌리는 이유가 여기에 있다.
통제된 환경에서만 학습된 AI는 현실의 변수 앞에서 무력하다.
광원이 달라지고, 열원이 예상과 다르고, 학습되지 않은 상황이 터진다.
실험실 온실 속 데이터로 학습된 AI가 현장에서 제대로 동작할지는 미지수다.

따라서 AI를 야생에 던져놓을 필요가 있다.
디지털 트윈이 AI를 위한 야생이 된다.
현실과 유사할수록 이 야생의 가치는 올라간다.

2. 관제
간단하게 데이터 연동이라고도 설명할 수 있다.
수집되는 데이터들을 가상공간 안에서 모니터링 하는 것인데,
이 관제 기능이 더 나아간다면 수집된 데이터 이상의 다른 데이터를 생산할 수 도 있어야 한다.
예를 들어 모터가 120만번 회전했을 경우 이 모터의 내구도가 얼마나 남았을지 같은 물리적인 데이터를 이야기 하는 것이다.

3. 연계
연계는 여섯 가지 핵심 개념과는 별개로, 예측·학습·적용·연합 단계를 수행하기 위해 외부 프로그램과 연결하는 수단을 이야기한다.
다른 프로그램(AI던 다른 개발자던)이 내부를 조작할 수 있어야 한다.
완성된 가상 환경은 레고블럭처럼 이리저리 조작 가능해야 한다.
시뮬레이션 엔진이던 뭐던 간에.
지금은 요즘 새로 나온 MCP 같은 개념으로 생각하면 된다.

참고 - 적용 단계란?
여섯 가지 핵심 개념 중 "적용"은 가상 환경에서의 예측·학습 결과가 실제 현실로 나타나는 단계를 의미한다.
피지컬 AI가 가상환경에서 학습을 마치고 현실의 로봇으로 배치되는 것이 대표적인 예다.
스튜디오가 직접 담당하는 범위는 아니지만, 모사와 관제를 통해 만들어진 가상 공간이 이 단계의 기반이 된다.

4. 그외
이 외에도 필수적인 요소들은 많지만 이제 이야기하고자 하는 Octopus Studio와는 거리가 있기에 생략하겠다.

# Octopus Studio
앞서 디지털 트윈을 위해 필요한 것들을 이야기했다.
가상 환경을 구축하고(모사), 실시간 데이터와 연동하고(관제), 외부에서 접근할 수 있어야 한다(연계).

Octopus Studio는 이것들을 가능하게 하는 에디터 프로그램이다.
디지털 트윈의 시작점을 만드는 도구다.

스튜디오는 트윈을 만들어 낸다.
그리고 누군가 트윈을 사용한다.

즉 스튜디오 사용자와 트윈 사용자는 다르다.
유니티는 엔진을 만들고, 우리는 엔진을 사용해서 프로그램을 만들어 낸다. 이 프로그램은 고객이 사용한다.
우리는 스튜디오를 만들고, 엔지니어가 스튜디오를 사용해서 트윈을 만들어 낸다. 이 프로그램은 고객(최종사용자)이 사용한다.

이러한 관점에서 스튜디오의 1차 고객은 엔지니어이다.
스튜디오를 직접적으로 사용하는 사람이다.

2차 고객은 최종사용자다.
앞서 설명했듯이 관리자가 될 수도 있고, AI나 외부의 시뮬레이션 엔진이 될 수도있다.

프로그램을 두 개 만드는 것인가?
그렇다.

다만 기술적으로는 스튜디오와 거의 동일할 것이고(스튜디오의 포크 브랜치같은)
개념적으로 다른 프로그램이라는 의미이다.

스튜디오는 자체적인 빌드를 통해 트윈을 만들어내고 이 트윈은 트윈 플레이어를 통해 실행한다.(스튜디오에는 트윈플레이어가 내장되어 있다고 볼 수 있다.)

우리가 만드는건 이 두 가지 프로그램-스튜디오-트윈플레이어라는 생각을 가지고 다음으로 넘어가자.

## 용어 및 개념 정리
1. Octopus Studio (스튜디오)
-> XR 센터 메인 제품. 디지털 트윈 개발을 위한 에디터이다.
2. Octopus Twin (트윈)
-> 스튜디오를 통해 만들어지는 2차 제품. 단독으로 실행 불가능하며 스튜디오 혹은 후술할 트윈플레이어를 통해 실행할 수 있다.
3. Twin Player (트윈 플레이어)
-> 스튜디오를 통해 만든 트윈을 실행 할 수 있는 프로그램. 유니티 에디터의 플레이 모드처럼 스튜디오에 내장되어 있으며, 독립 배포도 가능하다.
4. Twin File (트윈 파일)
-> 스튜디오의 빌드를 통해 만들어지는 산출물 파일. 트윈플레이어가 이 파일을 읽어 가상 환경을 재현한다.

여기까지 개념을 정리 했으니 각 주체가 무엇을 할 수 있어야 하는지 정의하자.

## 스튜디오가 할 수 있어야 하는 것들
1. 3D 레이아웃을 구성할 수 있어야 한다.
2. 3D 모델링과 실시간 데이터를 연동할 수 있어야 한다.
3. 3D 모델링의 동작-애니메이션-을 실시간 데이터를 통해 연결할 수 있어야 한다.(간접적인 데이터도 포함할 수 있다.)
4. 트윈에서 가능한 상호작용-API-을 정의할 수 있어야 한다.
5. 트윈을 빌드 할 수 있어야 한다.
6. 트윈을 테스트 할 수 있어야 한다.
7. 트윈 플레이어와 별개로 동작할 수 있어야 한다.

## 트윈에 포함 되어야 하는 것들
1. 3D 레이아웃을 구축하는데 있어서 충분한 데이터를 포함-참조하고 있어야한다.
2. 트윈 플레이어와 연동하여 스튜디오에서 연결한 데이터들과 연결할 수 있는 데이터를 포함-참조하고 있어야한다.

## 트윈 플레이어가 할 수 있어야 하는 것들
1. 트윈파일을 기반으로 환경을 포함한 3D 레이아웃을 구현할 수 있어야 한다.
2. 트윈파일 구조가 수정되더라도 치명적인 영향은 없어야 한다.
3. 트윈파일을 기반으로 자동적으로 관제시스템 연동이 가능해야 한다.
4. 스튜디오와 별개로 동작할 수 있어야 한다.
5. 외부 프로그램이 연계할 수 있도록 자신의 API 스펙을 자동으로 노출(Self-describing API)할 수 있어야 한다.

## 시스템 아키텍처
핵심 개념과 기능, 고려해야 할 부분에 대해 알았다.
이제 스튜디오의 뼈와 정신을 구축할 차례이다.

### 프로그램 생명 주기
우선 주체들을 나열해봤다.
1. 개발자(우리)
2. 스튜디오 
3. 엔지니어(스튜디오사용자)
4. 트윈
5. 트윈플레이어
6. 일반사용자

다음 이야기 전에 트윈에 대해 간략하게 정의하고 가야한다.
트윈의 경우 스튜디오를 통해 나오는 산출물 파일이다.
내부 파일 구조를 어떻게 할 것인지 아직 명확하게 정의하지는 않았지만
1. 이전 버전의 트윈 파일을 열었을 때
2. 상위 버전의 트윈 파일을 열었을 때
이 두 가지 상황에 대한 처리(버전호환성)가 용이하게끔 구조가 짜여있고, 
플레이어나 스튜디오 또한 버전 호환성에 대해 처리가 되어있다고 가정한다.

스튜디오는 크게 세 가지 레이어로 구분한다.
1. 시스템 레이어
2. 프로그램 레이어
3. 기능 레이어

가장 기본이 되는 것은 시스템 레이어이다.
스튜디오 개발자들을 위해 마련된 영역이며, 독립적이다. (다른 프로젝트에서도 사용가능해야 한다는 의미이다.)
프로젝트 상관 없이 적용 가능한 기초 구조와 기능의 영역이다.
이후 프로그램 레이어는 이 시스템 레이어의 기능들을 통해 프로그램의 관리를 수행한다.

프로그램 레이어는 시스템 레이어 위에서 프로젝트의 틀을 잡는 영역이다.
프로그램에 필요한 초기화, 생명주기, 하위 기능들의 관리를 직접적으로 담당한다.

기능 레이어는 프로그램 레이어 위에서 동작하는 개별적인 기능의 묶음 단위를 의미한다.
예를 들어 스튜디오는 두 가지 레이어를 기본적으로 가지고 있다.
1. 에디터 레이어 : 스튜디오내에서 사용 가능한 에디팅 기능의 영역
2. 트윈 레이어 : 트윈의 동작에 필요한(AGV, Crane, 객체 데이터 패널 등)

### 설계 기준
아키텍처는 무엇인가? 이전에도 설명한 적이 있지만 개발자간의 약속이다.
아키텍처는 목적을 가지고 설계된다. 안정성, 확장성, 독립성...

대부분의 아키텍처는 결과만을 이야기 하지만, 과정에 대한 설명이 부족한 경우가 태반이기에
결국 아키텍처를 왜 설계하는지? 에서 벗어나지 못하고 수없이 스파게티를 삶게 된다.

그런데 대부분의 아키텍처는 추상적이어서 이해하기 쉽게 설명하기 어렵고, 
실무에서 적용해야 하는 명확한 포인트를 잡기 어렵다.
이유는 아키텍처는 프로덕트 관점에서 짜여지기 때문이다.
추상적인 기능들은 모호한 클래스로 나오고, 모호한 기준과 흐릿한 연결성으로 필연적으로 개발자의 눈과 손을 어지럽히게 된다.

이번 아키텍처를 이루는 핵심 가치는
1. 쓰기 쉽고
2. 바꾸기 쉽고
3. 명확하게 정의한다.

쓰기 쉬워야 지키기 쉽고
바꾸기 쉬워야 유지하기 쉽고
명확해야 이해하기가 쉽다.

하지만 목적과 목표는 없다.

코드 짜면서 어떤 생각들을 하시나요?
 "음, 아키텍처를 지키면서 짜니 프로그램의 전반적인 안정성이 올라가는군."
 "역시 튼튼하고 견고한 아키텍처 구조가 있으니 코드 짜는게 수월하구만."
아니면
 "아 이거 어디에 넣어야 하지?"
 "코드 너무 더럽네... 재활용 못하겠다..."

이 아키텍처는 앞서 이야기한 세가지 핵심 가치를 지켜내는 방향으로 설계되었다.
개발자 모두가 이 가치에 공감하고 이해한다면 안정성이니 확장성이니 하는 것들은 자연스레 따라오게 되어 있다.

아키텍처는 프롬프트다.

AI에게 작업을 맡기는 것처럼 
명확하고 섬세한 기준을 통해 
개발자의 의사결정 시간을 줄이고, 
코드를 탐색하는 시간을 줄이고, 
수정하는 시간을 줄여서,
코드의 품질을 높이고,
코드베이스의 재활용성을 높이고,
프로그램 자체의 퀄리티를 높일수가 있다.

## 프로그램 기초 구조
아키텍처의 뿌리가 될 기초 구조 설명으로 이어가자.

1. XRSystem
- 시스템 레이어
- 프로젝트와 무관한 기초 라이브러리
- 별도로 버전이 관리된다.

2. SceneBase
- 시스템 레이어
- 모든 Scene이 상속 받아야 하는 추상 클래스

여기서 앞으로 Scene이 의미하는 것에 대해 설명하고 넘어가자.

유니티에서 Scene은 빈 공간이다. 오브젝트를 배치하면 하나의 환경이 된다.
하지만 우리가 만드는 것은 게임이 아니다.
스테이지를 넘기듯 Scene을 전환하는 방식이 아니라,
하나의 Scene이 하나의 완결된 프로그램으로 동작해야 한다.

따라서 이 프로젝트에서 Scene은 "하나의 프로그램 단위"로 재정의한다.
Scene 전환은 스테이지 전환이 아니라 프로그램 전환이다.

예를 들어 기능 레이어의 에디터 기능을 걷어내고 다른 에디터 기능으로 교체한다면,
스튜디오에서 다른 프로그램이 되는 것이다.

3. SystemScene
- 시스템 레이어
- 기초 기능을 초기화한다.

4. AppScene
- 프로그램 레이어
- 프로젝트에 종속되는 초기화(로그인, 옵션 등)를 처리.
- 하위 SubScene들을 관리한다.

5. SubScene
- 기능 레이어
- StudioScene(에디터 기능), TwinScene(런타임 기능)같은 Scene들이 여기에 해당된다.
- 프로그램 단위로 필요한 기능들을 포함하고 있다.

## 레이어별 기능 정의
각 레이어에 무엇이 포함되는지 정의한다.

### 시스템 레이어
프로젝트 독립적인 기능들이 포함되는 영역.

예시
- 유틸리티: 확장 메서드, 자료구조, 수학 헬퍼 등
- 범용 시스템: 이벤트, 직렬화, 로깅, 오브젝트 풀링 등
- SceneBase 및 Scene 생명주기 관리

### 프로그램 레이어
시스템 레이어 위에서 프로젝트의 틀을 잡는 영역.
기능 레이어를 포함하며, 다른 레이어도 포함할 수 있다.

예시
- AppScene: 로그인, 프로젝트 선택 등 프로그램 초기화
- SubScene 관리: 하위 기능 Scene의 로딩, 전환, 해제
- 빌드 설정: 에디터/런타임 기능의 포함 여부 결정

### 기능 레이어
프로그램 레이어 안에서 실제 기능들이 포함되는 영역.
에디터 기능(스튜디오용)과 런타임 기능(트윈플레이어용)이 모듈로 구분된다.

예시
- 3D 레이아웃: 오브젝트 배치 및 편집
- 데이터 바인딩: 외부 데이터와 오브젝트 연결
- 관제 연동: 실시간 데이터 수신 및 모니터링
- 트윈 파일 I/O: 트윈 파일의 직렬화/역직렬화
- API 정의 및 노출: 트윈의 상호작용 정의와 외부 연계

### 레이어 판별 기준
새로운 코드를 작성할 때 "이건 어느 레이어에 넣어야 하지?"라는 질문에 아래 기준이 답이 된다.

**시스템 레이어**
- 프로젝트 도메인 고유 명사(Studio, Twin 같은)가 코드에 존재하지 않는가?
- 다른 프로젝트에 그대로 가져가도 동작하는가?

**프로그램 레이어**
- 이 코드가 없으면 프로그램 자체가 실행되지 않는가? 그렇다면 여기다.
- 특정 기능(3D 편집, 관제 등)이 없어도 프로그램이 켜지고 꺼지는 것과 관련된 영역이다.

**기능 레이어**
- 이 코드를 빼더라도 프로그램은 돌아가지만 사용자가 할 수 있는 일이 줄어드는가? 그렇다면 여기다.

### 폴더 구조
```
Assets/
├── Editor/              ← Engine Custom Editor 코드. 시스템 레이어
├── DownloadAssets/       ← 외부 에셋. 최소한의 수정 외에 건드리지 않는다.
├── Resources/            ← 스크립트와 관련 없는 에셋들만 포함.
│   └── UITemplate/
│       └── UVC/          ← UI Toolkit 템플릿 UI 리소스
│           ├── Images/
│           ├── CommonStyle/   ← 공통 uss
│           ├── Buttons/
│           ├── Icons/
│           ├── Texts/
│           ├── APanel/
│           │   ├── APanel.uss
│           │   └── APanel.uxml   ← 같은 폴더의 uss를 우선 사용
│           └── BPanel/
│               └── BPanel.uxml   ← 같은 폴더에 uss가 없으면 CommonStyle 사용
├── Models/
├── Materials/            ← 재질에 따라 폴더를 나눈다.
│   ├── Metal/
│   ├── Wood/
│   ├── Paper/
│   ├── Color/
│   └── UnlitColor/
├── Textures/             ← Materials와 마찬가지로 재질에 따라 폴더를 나눈다.
│   └── Metal/
│       └── Metal_0/
│           ├── Metal_0_Normal
│           └── Metal_0_Base
├── Settings/             ← 유니티 내부 설정
├── Scenes/
│   ├── SystemScene.scene
│   ├── AppScene.scene
│   └── SubScenes/
│       ├── StudioScene/
│       │   └── TestScenes/  ← 기능 추가 시 해당 기능의 예제 Scene을 반드시 포함.
│       └── TwinScene/
│           └── TestScenes/  ← 기능 추가 시 해당 기능의 예제 Scene을 반드시 포함.
├── TextMeshPro/          ← 건드리지 않는다.
│   └── Fonts/
└── Scripts/
    └── UVC/
        ├── Base/             ← 시스템 레이어. 프로젝트 무관한 공통 모듈.
        ├── Core/             ← 프로그램 레이어. 초기화, 생명주기, 기능 간 통신.
        ├── Studio/           ← 기능 레이어 (에디터 기능)
        └── Twin/             ← 기능 레이어 (런타임 기능)
```

## 레이어 간 데이터 흐름과 참조 규칙

### 데이터 흐름
의존성과 데이터의 흐름은 항상 상위에서 하위로만 흐른다.

```
시스템 레이어
        ↓
프로그램 레이어
        ↓
기능 레이어 (에디터 / 런타임)
```

초기화, 토큰 전달, 생명주기 관리 모두 이 방향을 따른다.
같은 레벨의 기능 레이어끼리는 직접적인 데이터 흐름이 없다. 프로그램 레이어가 중개한다.

### 참조 규칙
데이터 흐름을 기반으로 참조 규칙이 성립한다.

- 상위 레이어는 하위 레이어를 참조할 수 있다. 중간 레이어를 건너뛰는 직접 참조도 허용한다.
- 하위 레이어는 상위 레이어를 참조할 수 없다.
- 같은 레벨의 기능 레이어 간에는 직접 참조를 금지한다. 반드시 프로그램 레이어를 경유한다.

## 코드 컨벤션
C# 기본 가이드라인을 따르며, 세부 규칙은 프로젝트 가이드 문서에 정리되어 있다.

핵심 규칙:
- 네임스페이스는 UVC.레이어명을 따른다. (UVC.Base, UVC.Core, UVC.Studio, UVC.Twin)
- 네이밍: PascalCase(타입/메서드/프로퍼티), camelCase(로컬/파라미터), _camelCase(private 필드)
- 4칸 들여쓰기, Allman 중괄호
- Unity: [SerializeField] private 사용, 빈 이벤트 메서드 삭제, GetComponent 캐싱

## 초기화 단계
초기화의 주체는 SceneBase를 상속받은 클래스들이다.
따라서 책임 영억의 주체도 SceneBase 클래스들이 중심이 된다.

1. 프로그램 실행
2. SystemScene Load
3. SystemScene에서 시스템 기능 초기화
4. SystemScene이 AppScene을 Load
5. AppScene이 프로그램 기능 초기화
6. AppScene에 정의된 대로 SubScenes Load
7. 필요한 만큼 Load 되면 정의된 순서대로 AppScene이 SubScenes 초기화

## 비동기 제어
비동기는 프로그램의 흐름을 유연하게 하고, 사용자 경험을 끌어올리는 데 필수적인 기술이다.
다만 그 효용성만큼 위험이 산재한 기술이기도 하다.

비동기 기능 관리에서 가장 먼저 고려해야 하는 부분은 취소의 흐름이다.
작업의 취소가 제대로 이루어지지 않는다면 사용자가 취소한 작업이 예상하지 못한 순간에 예상하지 못한 모습으로 튀어나올 수도 있고, 이미 사라진 인스턴스를 건드려 프로그램을 뻗게 만드는 경우가 생긴다.

앞선 초기화 단계에서 SceneBase가 책임의 주체라고 설명했다.
책임의 주체라는 것은 관리 주체라는 의미이기도 하다.
따라서 비동기 취소를 비롯한 비동기 제어 흐름은 이 SceneBase를 기반으로 한다.

이를 위해 모든 비동기 작업은 AsyncContainer를 통해서만 실행한다.
직접 async/await를 호출하는 것은 금지다.

컨테이너를 거치지 않은 비동기는 유령이다.
실행 중인지, 실패했는지, 얼마나 걸렸는지 아무도 모른다.
Scene이 파괴될 때 정리할 수도 없다.

컨테이너를 거치면
- 어떤 Scene에서 어떤 작업이 돌아가고 있는지 식별할 수 있다.
- 소요 시간이 자동으로 측정된다.
- 에러가 컨테이너 단위로 집중 처리된다.
- Scene이 파괴되면 해당 컨테이너의 모든 작업이 자동으로 취소된다.

각 SceneBase는 자신의 AsyncContainer를 소유한다.
초기화가 위에서 아래로 흘러가듯, 비동기 제어권도 위에서 아래로 흘러간다.

```
1. 프로그램 실행

2. SystemScene Load
3. SystemScene 초기화
   └ AsyncContainer 생성 (최상위. 부모 없음.)
     이 컨테이너가 프로그램 전체 생명주기의 뿌리가 된다.

4. SystemScene이 AppScene을 Load
5. AppScene 초기화
   └ SystemScene으로부터 토큰을 받아 AsyncContainer 생성
   └ RequestRouter 생성 (SubScene 간 통신용. AppScene이 소유.)

6. AppScene에 정의된 대로 SubScenes Load
7. AppScene이 SubScenes 초기화
   └ 각 SubScene에 AppScene의 토큰과 RequestRouter를 전달
   └ 각 SubScene은 전달받은 토큰으로 자신의 AsyncContainer를 생성
```

Scene 내부에서 성격이 다른 비동기 작업이 섞여 있다면(예: 모델 로딩과 자동저장) 서브컨테이너로 분리한다. 서브컨테이너는 부모 컨테이너에 종속되며, 부모가 취소되면 함께 취소된다.

### 비동기 제어의 중요성
이건 미리 안해놓으면 나중에 문제가 무조건 생긴다. 
장담할 수 있다.
한 번은 실수고 두 번은 습관이다. 
필자는 한번만 경험해보면 충분하다고 생각한다...


### 취소 전파

취소도 위에서 아래로 흘러간다. 하위가 취소되더라도 상위에는 영향이 없다. 단방향이다.

예시를 들어 설명한다.

AppScene은 지금 A, B, C 세 가지 씬을 다루고 있다.
최초 실행 시 A와 B를 로드하고 정상적으로 초기화했다.
사용자는 A와 B 간 비동기 통신으로 진행되는 기능을 호출했다.
사용자는 직후 B를 언로드하고 C를 불러오고자 하는 상황이다.

이 시점에서 취소가 발생하는 대상은
1. A와 B 간의 비동기 통신
2. B 자체적으로 실행 중인 비동기 기능들

고려해야 하는 부분은
1. B의 취소로 A에 문제가 생기지 않아야 한다.
2. 놓치는 비동기 함수 없이 모두 정상적으로 취소되어야 한다.

B의 AsyncContainer가 취소되면 B 내부의 모든 비동기 작업이 정리된다.
A와의 통신은 RequestRouter를 경유하고 있으므로, B가 취소되면 A에게 취소 사실이 전달되지만 A의 컨테이너 자체에는 영향이 없다.

더 넓은 범위의 취소도 같은 원리다.

```
서브컨테이너 취소 (특정 작업 그룹만 취소)
→ 해당 서브컨테이너의 비동기만 정리. 같은 Scene의 다른 서브컨테이너는 영향 없음.

SubScene 취소 (Scene 언로드)
→ 해당 Scene의 모든 서브컨테이너가 함께 정리. 다른 SubScene과 AppScene은 영향 없음.

AppScene 취소 (프로그램 전환)
→ 하위 모든 SubScene의 컨테이너가 함께 취소.

SystemScene 취소 (프로그램 종료)
→ AppScene 이하 전체 취소.
```

취소된 컨테이너는 재사용할 수 없다.
자체 취소 후 재개가 필요하면 컨테이너의 Reset으로 새 토큰을 발급받는다.
상위에 의해 취소된 경우에는 상위가 하위를 다시 초기화해야 한다.
상위가 죽었는데 하위가 혼자 부활하는 것은 허용하지 않는다.

### Scene 간 통신

A와 B의 직접 통신을 막는다는 것은 앞서 레이어 규칙에서 이미 정의한 부분이다.
비동기 통신도 마찬가지다. 반드시 RequestRouter를 경유한다.

RequestRouter는 AppScene이 초기화 시 생성하고, SubScene에 함께 전달한다.
프로그램 실행 흐름에서 위에서 아래로 넘겨지는 것들 중 하나일 뿐이다.

여기서 중요한 것은 통신의 상태가 명확해야 한다는 점이다.

단순히 "요청을 보내고 응답을 받는다"로는 부족하다.
발신자도 취소할 수 있고, 수신자도 취소할 수 있다.
성공인지, 실패인지, 누가 취소한 것인지 양쪽 모두 구분할 수 있어야 한다.

따라서 RequestRouter는 함수 호출을 중계하는 것이 아니라, 양쪽이 공유하는 통신 객체를 생성하여 전달한다.

```
발신자(A)               통신 객체                 수신자(B)
    │                 ┌──────────┐                    │
    ├─ 요청 생성 ────→│ Payload  │── 수신자에 전달 ──→│
    │                 │ Status   │                    │
    │                 └──────────┘                    │
    │                      │                          │
    │   B가 성공:          │←── Complete(결과) ────────┤
    │←─ 결과 수신          │                          │
    │                      │                          │
    │   B가 실패:          │←── Fail(에러) ───────────┤
    │←─ 에러 수신          │                          │
    │                      │                          │
    │   A가 취소:          │                          │
    ├─ Cancel() ──────→    │──── B가 감지 ───────────→│ 처리 중단
    │                      │                          │
    │   B가 취소:          │←── Cancel() ─────────────┤
    │←─ 취소 수신          │                          │
```

통신 객체의 상태:
- Pending — 처리 중
- Success — 수신자가 성공 응답
- Failed — 수신자가 실패 보고
- CancelledBySender — 발신자가 취소
- CancelledByReceiver — 수신자가 취소

RequestRouter는 통신 객체를 생성하고 양쪽에 전달하는 역할만 한다.
상태 변경은 양쪽이 직접 통신 객체에 한다.
라우터가 상태를 소유하지 않는다는 원칙은 유지된다.
통신 객체의 생명주기는 요청 하나에 한정된다.

### 비동기 흐름 전체 구조

앞선 내용들을 종합한 전체 비동기 흐름이다.

```
SystemScene [AsyncContainer ─ 최상위]
│
└─ AppScene [AsyncContainer] [RequestRouter]
   │
   ├─ SubScene A ──────────────────────────────────
   │  [AsyncContainer]
   │   ├─ 서브컨테이너: 로딩 ── AsyncTask(LoadModel)
   │   └─ 서브컨테이너: 저장 ── AsyncTask(AutoSave)
   │
   ├─ ─ ─ RequestRouter ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─
   │       A ──→ 통신 객체 ──→ B
   │
   └─ SubScene B ──────────────────────────────────
      [AsyncContainer]
       └─ AsyncTask(LoadTwin)

취소 전파 (↓ 단방향, 상위 → 하위)
───────────────────────────────────
SystemScene 취소 → AppScene 이하 전체 취소
AppScene 취소    → 모든 SubScene 취소
SubScene B 취소  → B 내부만 정리. A·AppScene 영향 없음
서브컨테이너 취소  → 해당 그룹만 정리. 같은 Scene 다른 그룹 영향 없음

비동기 작업 실행 ── Scene 내부
──────────────────────────────
호출자 → Async.Run(new LoadModel { Path = path })
                │
                ├─ AsyncContainer가 작업 등록 (추적·측정 시작)
                ├─ CancellationToken 발급 → Execute(ct) 실행
                │
                ├─ 성공: TResult 반환 → 호출부의 await가 결과를 수신
                │        var data = await Async.Run(new LoadModel { Path = path });
                │        // data에 ModelData가 담겨 있다. 바로 사용.
                │
                ├─ 실패: Execute 내부 예외 → AsyncContainer가 포착 → 호출부에 예외 전파
                │
                └─ 취소: 컨테이너 Cancel → ct 취소 → OperationCanceledException

비동기 작업 실행 ── Scene 간 (RequestRouter)
──────────────────────────────────────────
발신자(A) → Router.Request(new PreviewReq { TargetId = "pump-01" }, ct)
                │
                ├─ RequestRouter가 통신 객체 생성 (Status = Pending)
                ├─ 등록된 수신자(B)의 핸들러에 요청 전달
                │
                ├─ 수신자 성공: RouteResponse.Status = Success
                │               RouteResponse.Result에 값이 담김
                │               → 발신자의 await가 RouteResponse를 수신
                │
                │        var res = await Router.Request(new PreviewReq { ... }, ct);
                │        if (res.Status == RouteStatus.Success)
                │            Use(res.Result);         // 결과 사용
                │        else if (res.Status == RouteStatus.Failed)
                │            Handle(res.Error);       // 에러 처리
                │        else
                │            // CancelledBySender 또는 CancelledByReceiver
                │
                ├─ 수신자 실패: RouteResponse.Status = Failed, Error에 예외 담김
                ├─ 발신자 취소: ct 취소 → 수신자의 ct도 취소 → CancelledBySender
                └─ 수신자 취소: 수신자가 Cancel → CancelledByReceiver
```

### 비동기 규칙

#### 기능을 구현할 때

비동기 함수를 직접 호출하지 않는다. 반드시 Scene의 AsyncContainer를 통해 실행한다.

작업은 AsyncTask를 상속한 클래스의 인스턴스로 정의한다.

```
class LoadModel : AsyncTask<ModelData>
{
    string Path
    async Execute(ct) → DownloadFile(Path, ct) → ParseModel
}

result = await Async.Run(new LoadModel(path))
```

- 작업 이름은 클래스 타입에서 자동 추출된다. 문자열 불필요.
- 매개변수는 클래스 프로퍼티로 정의한다. 뭘 넘겨야 하는지 명확.
- 반환 타입은 제네릭으로 고정된다. 캐스팅 불필요.

#### 다른 Scene의 기능과 연동할 때

다른 SubScene의 기능을 직접 호출하지 않는다. RequestRouter를 통해 요청한다.

통신도 클래스 인스턴스로 정의한다. 타입 자체가 채널이 된다.

```
class PreviewRequest : RouteRequest<PreviewResult>
{
    string TargetId
}

// 발신
result = await Router.Request(new PreviewRequest { TargetId = "pump-01" })

// 수신 등록
Router.Register<PreviewRequest>((req, ct) => {
    // req.TargetId 사용, PreviewResult를 return
})
```

- 상대의 응답 상태는 Success / Failed / CancelledByReceiver로 구분된다.
- 발신자가 취소하면 수신 측의 ct가 취소된다.


## 코드 예시

###SceneBase

```csharp
public abstract class SceneBase : MonoBehaviour
{
    protected IAsyncContainer Async { get; private set; }

    // 상위 Scene이 호출한다. 하위에서 직접 호출 금지.
    public async Task Initialize(CancellationToken parentToken)
    {
        Async = new AsyncContainer(parentToken, GetType().Name);
        await OnInitialize();
    }

    protected abstract Task OnInitialize();

    protected virtual void OnDestroy() => Async?.Cancel();
}
```

- SystemScene은 부모 토큰 없이 최상위 AsyncContainer를 생성한다.
- AppScene은 SystemScene의 토큰을 받는다. RequestRouter를 생성하고 소유한다.
- SubScene은 AppScene의 토큰과 RequestRouter를 전달받는다.

```csharp
// ── 올바른 사용 ──
public class StudioScene : SubScene
{
    protected override async Task OnInitialize()
    {
        var layout = await Async.Run(new LoadEditorLayout());
    }
}

// ── 금지 ──
public class StudioScene : SubScene
{
    private async void Start()              // MonoBehaviour 직접 사용 금지
    {
        await LoadEditorLayoutAsync();      // 컨테이너 미경유 금지
    }
}
```

###AsyncContainer

```csharp
public interface IAsyncContainer
{
    Task<TResult> Run<TResult>(AsyncTask<TResult> task);
    Task Run(AsyncTask task);

    IAsyncContainer CreateChild(string name);

    void Cancel();
    void Reset();       // 자체 취소 후 재사용 시에만. 상위에 의한 취소 시 사용 불가.

    bool IsCancelled { get; }
}
```

###AsyncTask

```csharp
public abstract class AsyncTask<TResult>
{
    // ct는 AsyncContainer가 제공. 내부 비동기 호출에 반드시 전파.
    protected abstract Task<TResult> Execute(CancellationToken ct);
}

// 반환값이 없는 경우
public abstract class AsyncTask
{
    protected abstract Task Execute(CancellationToken ct);
}
```

```csharp
// ── 올바른 사용 ──
class LoadModel : AsyncTask<ModelData>
{
    public string Path { get; init; }

    protected override async Task<ModelData> Execute(CancellationToken ct)
    {
        var file = await DownloadFile(Path, ct);    // ct 전파
        return ParseModel(file);
    }
}

var data = await Async.Run(new LoadModel { Path = path });

// ── 금지 ──
var data = await LoadModelAsync(path);              // 컨테이너 미경유
var data = await Task.Run(() => LoadModel());       // 컨테이너 미경유
_ = SomeMethodAsync();                              // fire-and-forget 금지
```

###RequestRouter

```csharp
public enum RouteStatus
{
    Pending,
    Success,
    Failed,
    CancelledBySender,
    CancelledByReceiver
}

public abstract class RouteRequest<TResult>
{
    // 요청 파라미터는 하위 클래스의 프로퍼티로 정의한다.
}

public sealed class RouteResponse<TResult>
{
    public RouteStatus Status { get; }
    public TResult Result { get; }      // Success일 때만 유효
    public Exception Error { get; }     // Failed일 때만 유효
}

public interface IRequestRouter
{
    // 발신. senderCt 취소 시 수신 측 ct도 취소.
    Task<RouteResponse<TResult>> Request<TResult>(
        RouteRequest<TResult> request,
        CancellationToken senderCt = default);

    // 수신 등록. 타입 하나당 핸들러 하나.
    void Register<TRequest, TResult>(
        Func<TRequest, CancellationToken, Task<TResult>> handler)
        where TRequest : RouteRequest<TResult>;

    void Unregister<TRequest, TResult>()
        where TRequest : RouteRequest<TResult>;
}
```

```csharp
// ── 올바른 사용 ──

// 요청 정의
class PreviewRequest : RouteRequest<PreviewResult>
{
    public string TargetId { get; init; }
}

// 발신 (StudioScene)
var response = await Router.Request(
    new PreviewRequest { TargetId = "pump-01" }, ct);

if (response.Status == RouteStatus.Success)
    ShowPreview(response.Result);

// 수신 등록 (TwinScene)
Router.Register<PreviewRequest, PreviewResult>(async (req, ct) =>
{
    return await GeneratePreview(req.TargetId, ct);
});

// ── 금지 ──
twinScene.GeneratePreview("pump-01");       // SubScene 직접 호출 금지
```
