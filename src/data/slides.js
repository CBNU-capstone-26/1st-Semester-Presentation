// 물피도주 감지 서비스 발표자료 슬라이드 데이터셋
// PPTXGenJS 와이드스크린 표준(10.0 x 5.625 인치)을 기준으로 x, y, w, h 좌표 설계

export const slidesData = [
  {
    id: 1,
    type: 'title',
    layout: 'template',
    title: '물피도주 감지 서비스',
    subtitle: '팀 시옷 ( S I O T )',
    elements: [
      { text: '물피도주 감지 서비스', x: 1.0, y: 1.8, w: 8.0, h: 1.2, fontSize: 44, color: 'D4F15D', bold: true, align: 'center', fontFace: 'Montaser' },
      { text: 'Hit-and-Run Detection Service', x: 1.0, y: 3.0, w: 8.0, h: 0.5, fontSize: 20, color: '39C5BB', bold: true, align: 'center', fontFace: 'Poppins' },
      { text: '팀 시옷 ( S I O T )', x: 1.0, y: 4.2, w: 8.0, h: 0.5, fontSize: 18, color: 'FFFFFF', align: 'center', fontFace: 'Jaso Sans' }
    ]
  },
  {
    id: 2,
    type: 'team',
    layout: 'template',
    title: '팀 소개 - 시옷 ( S I O T )',
    subtitle: '물피도주 감지 서비스 프로젝트',
    members: [
      { name: '이정주', role: 'AI 모델 학습', dept: '팀장 / 모델 아키텍처 설계' },
      { name: '박마누엘정', role: '데이터셋 전처리 및 AI 학습', dept: '데이터 파이프라인 / 증강 기획' },
      { name: '배기원', role: 'AI 모델 학습', dept: '하이퍼파라미터 최적화' },
      { name: '서범교', role: 'UI 개발', dept: '웹 인터페이스 / 대시보드 구축' }
    ],
    elements: [
      { text: '팀 소개 - 시옷 ( S I O T )', x: 0.6, y: 0.5, w: 6.0, h: 0.6, fontSize: 28, color: 'D4F15D', bold: true, fontFace: 'Jaso Sans' },
      { text: '물피도주 감지 서비스 프로젝트 멤버 구성', x: 0.6, y: 1.1, w: 8.0, h: 0.4, fontSize: 14, color: '9AA0A6', fontFace: 'Jaso Sans' }
    ]
  },
  {
    id: 3,
    type: 'motivation',
    layout: 'template',
    title: '문제 인식 ( MOTIVATION )',
    items: [
      {
        num: '01',
        desc: '경미한 접촉 사고는 블랙박스나 CCTV 영상만으로 즉시 판단하기 어려워,\n사람들이 직접 수동으로 확인해야 하는 경우가 많음'
      },
      {
        num: '02',
        desc: '수많은 영상 속에서 사고 발생 여부를 확인하고 판단하는 데\n불필요한 시간과 인력 소모가 매우 큼 (담당자가 일일이 직접 검토)'
      },
      {
        num: '03',
        desc: 'AI 기반 자동 판단 시스템을 도입하면 보험사, 교통 관제,\n주차장 관리 등 다양한 사회적 안전망 구축에 직접적인 기여 가능'
      }
    ],
    elements: [
      { text: '문제 인식 ( MOTIVATION )', x: 0.6, y: 0.5, w: 6.0, h: 0.6, fontSize: 28, color: 'D4F15D', bold: true, fontFace: 'Jaso Sans' }
    ]
  },
  {
    id: 4,
    type: 'goal',
    layout: 'template',
    title: '프로젝트 목표',
    items: [
      {
        title: '실제 현장 적용 가능한 높은 완성도',
        desc: '단순한 AI 모델 학습 성공을 넘어, 실제 사용자 시나리오 및 필드 테스트에 적용 가능한 완성도 높은 통합 시스템 개발을 목표로 함'
      },
      {
        title: '자동 충돌 분석 및 직관적 예측 제공',
        desc: '사용자가 차량 블랙박스 또는 CCTV 영상을 업로드하면 AI 모델이 자동으로 충돌 여부를 즉각 분석하고, 예측 신뢰도를 화면에 직관적으로 표시'
      },
      {
        title: '사회적 비용 절감 및 판단 자동화',
        desc: '보험사, 관제 시스템, 개인 사용자 등 다양한 환경에서 물피도주 사고의 1차 판단을 자동화하여 물리적인 검토 비용과 사회적 손실 획기적 절감'
      }
    ],
    elements: [
      { text: '프로젝트 목표', x: 0.6, y: 0.5, w: 6.0, h: 0.6, fontSize: 28, color: 'D4F15D', bold: true, fontFace: 'Jaso Sans' }
    ]
  },
  {
    id: 5,
    type: 'workflow',
    layout: 'original', // 원본 레이아웃 유지형
    title: '시스템 WORKFLOW (기술 스택)',
    image: '/assets/img-000.png',
    legend: [
      { title: 'Frontend', techs: ['React.js', 'Vite', 'Vanilla CSS'] },
      { title: 'Backend API', techs: ['FastAPI', 'Uvicorn'] },
      { title: 'Task Queue', techs: ['Celery', 'Redis'] },
      { title: 'Database', techs: ['MySQL', 'SQLAlchemy'] },
      { title: 'AI Model', techs: ['PyTorch', 'I3D-CNN Backbone'] }
    ],
    elements: [
      { text: '시스템 WORKFLOW (기술 스택)', x: 0.6, y: 0.5, w: 6.0, h: 0.6, fontSize: 28, color: 'D4F15D', bold: true, fontFace: 'Jaso Sans' }
    ]
  },
  {
    id: 6,
    type: 'algorithm_flow',
    layout: 'original', // 원본 화살표 단계 레이아웃
    title: 'ALGORITHMS FLOW',
    steps: [
      { step: '01', title: 'Data Read', desc: 'Input Clip 읽기 및 디코딩' },
      { step: '02', title: '3D CNN 입력', desc: '프레임 시퀀스 전처리 및 텐서 변환' },
      { step: '03', title: 'Conv 3D 계산', desc: '시공간 축 합성곱 연산 수행' },
      { step: '04', title: '클래스 분류', desc: '사고 / 정상 확률 및 임계값 판단' }
    ],
    elements: [
      { text: 'ALGORITHMS FLOW', x: 0.6, y: 0.5, w: 6.0, h: 0.6, fontSize: 28, color: 'D4F15D', bold: true, fontFace: 'Jaso Sans' }
    ]
  },
  {
    id: 7,
    type: 'dataset',
    layout: 'original', // 이미지 및 소스 링크 유지
    title: '데이터셋 구성',
    desc: '모형 RC카로 실제 물피도주 상황을 모사하여 자체 제작한 대규모 고품질 영상 데이터셋',
    image: '/assets/img-002.png',
    stats: [
      { label: '총 영상 데이터 개수', value: '832개 +' },
      { label: '메타데이터', value: '차량의 위치(BBox), 충돌 시점 포함 TXT' }
    ],
    sourceUrl: 'https://www.kaggle.com/datasets/inwoohwang2/parking-vehicle-hit-an-run-dataset',
    elements: [
      { text: '데이터셋 구성', x: 0.6, y: 0.5, w: 6.0, h: 0.6, fontSize: 28, color: 'D4F15D', bold: true, fontFace: 'Jaso Sans' }
    ]
  },
  {
    id: 8,
    type: 'preprocessing',
    layout: 'original', // 전처리 3종 이미지 병렬 배치
    title: '데이터 전처리',
    desc: '감시할 차량을 라벨링된 Bounding Box에 따라 실시간으로 크롭하고,\n해당 관심 영역(ROI)의 미세한 흔들림 및 주행 궤적을 정밀 감시.',
    subDesc: '다양한 데이터 증강(Augmentation) 기법을 활용하여 밝기(Brightness), 대비(Contrast), 채도(Saturation),\n색조(Hue), 좌우반전(Horizontal Flip)을 조절하여 실제 야외 환경 변화에 강력하게 대응.',
    images: [
      { label: 'Original', path: '/assets/img-003.png' },
      { label: 'Reversed Horizontally', path: '/assets/img-005.png' },
      { label: 'Dimmed', path: '/assets/img-007.png' }
    ],
    elements: [
      { text: '데이터 전처리', x: 0.6, y: 0.5, w: 6.0, h: 0.6, fontSize: 28, color: 'D4F15D', bold: true, fontFace: 'Jaso Sans' }
    ]
  },
  {
    id: 9,
    type: 'backbone',
    layout: 'original', // I3D-CNN 상세 아키텍처 다이어그램
    title: '물피도주 감지 AI',
    subtitle: '백본 네트워크 구성도',
    image: '/assets/img-009.png',
    desc: '기본 네트워크: I3D-CNN (Inflated 3D ConvNet)\n2D Inception 아키텍처를 3D 합성곱 구조로 팽창시켜\n시공간적 특징을 효과적으로 동시에 학습합니다.\n신경망 깊이를 확보하면서도 연산 효율성을 높였습니다.',
    elements: [
      { text: '물피도주 감지 AI', x: 0.6, y: 0.5, w: 4.0, h: 0.6, fontSize: 28, color: 'D4F15D', bold: true, fontFace: 'Jaso Sans' },
      { text: '백본 네트워크 구성도', x: 0.6, y: 1.1, w: 4.0, h: 0.4, fontSize: 16, color: '39C5BB', bold: true, fontFace: 'Jaso Sans' }
    ]
  },
  {
    id: 10,
    type: 'config_performance',
    layout: 'template', // 학습 설정 & 성능 대조군 구조
    title: '학습 설정 및 예측 성능',
    configs: [
      { label: 'Epochs', value: '30' },
      { label: 'Batch Size', value: '4' },
      { label: 'Learning Rate', value: '0.0001' },
      { label: 'Optimizer', value: 'Adam' },
      { label: 'Loss Function', value: 'CrossEntropyLoss' },
      { label: 'Hardware', value: 'GPU 활용 (CUDA 가속)' }
    ],
    performances: [
      { label: '16 EPOCH 정확도', value: '83.61%', isChart: true, color: 'D4F15D' },
      { label: '16 EPOCH LOSS', value: '0.2907', isChart: true, color: '39C5BB' }
    ],
    experimentNote: '1 epoch 실험 결과, 총 832개 샘플에 대해 약 42.63분의 학습 시간이 소요되었습니다. Loss 값은 초기 113.9655를 기록했으며, 현재 30 epoch 전체 에포크 학습을 순차적으로 진행 중입니다. 추가 에포크가 진행됨에 따라 점진적인 정확도 향상과 손실 값의 급격한 수렴이 증명되었습니다.',
    elements: [
      { text: '학습 설정 및 예측 성능', x: 0.6, y: 0.5, w: 6.0, h: 0.6, fontSize: 28, color: 'D4F15D', bold: true, fontFace: 'Jaso Sans' }
    ]
  },
  {
    id: 11,
    type: 'user_ui',
    layout: 'original', // 원본 텍스트 및 이미지 배치 구조
    title: '사용자 UI 소개',
    paragraphs: [
      '영상 업로드 → AI 모델 입력 → 사고 여부 예측의 직관적인 흐름을 제공합니다.',
      '예측 결과는 화면에 즉시 표시되며, 예측 신뢰도, 사고 라벨/탐지 결과, 분석 완료 상태를 확인할 수 있습니다. 예측 결과가 포함된 영상도 확인 가능합니다.'
    ],
    images: [
      '/assets/ui-1.png',
      '/assets/ui-2.png',
      '/assets/ui-3.png'
    ],
    elements: [
      { text: '사용자 UI 소개', x: 0.6, y: 0.4, w: 8.0, h: 0.5, fontSize: 24, color: 'D4F15D', bold: true, fontFace: 'Jaso Sans' },
      { text: '영상 업로드 → AI 모델 입력 → 사고 여부 예측의 직관적인 흐름을 제공합니다.', x: 0.6, y: 1.0, w: 8.8, h: 0.35, fontSize: 13, color: 'FFFFFF', bold: true, fontFace: 'Jaso Sans' },
      { text: '예측 결과는 화면에 즉시 표시되며, 예측 신뢰도, 사고 라벨/탐지 결과, 분석 완료 상태를 확인할 수 있습니다. 예측 결과가 포함된 영상도 확인 가능합니다.', x: 0.6, y: 1.4, w: 8.8, h: 0.5, fontSize: 11, color: '9AA0A6', fontFace: 'Jaso Sans' }
    ]
  },
  {
    id: 12,
    type: 'limitations',
    layout: 'template',
    title: '현재 한계점',
    items: [
      { title: '데이터셋 일반화의 한계', desc: '제한된 환경 및 모형 RC카 위주의 훈련 셋으로 인해 실제 도심 속 가혹한 기상 및 야간 주행 영상 분석 시 일반화 성능 제약 존재' },
      { title: '프레임 단위 정밀 충돌 검출', desc: '현재 모델은 영상 전체 클립에 대한 사고 여부 2진 분류(Binary Classification)만 수행하며, 충돌이 시작되는 정확한 타임스탬프 검출은 보완 필요' },
      { title: '컴퓨팅 연산량 부담', desc: '3D CNN(Convolution 3D) 연산 특성상 프레임 방향 연산 파라미터가 비대하여 실시간 엣지 디바이스 분석 및 학습 시 고사양 GPU 연산 자원이 강제됨' },
      { title: '시스템 연동 완성도', desc: 'AI 모델 백엔드 API 엔진과 웹 UI 간의 완전한 실시간 파이프라인 구성이 프로토타입 단계로, 프레임 드랍 및 병목 현상이 간헐적으로 관찰됨' }
    ],
    elements: [
      { text: '현재 한계점', x: 0.6, y: 0.5, w: 6.0, h: 0.6, fontSize: 28, color: 'D4F15D', bold: true, fontFace: 'Jaso Sans' }
    ]
  },
  {
    id: 13,
    type: 'next_tasks',
    layout: 'template',
    title: 'INDEX 여름학기 개선 과제',
    items: [
      { id: '01', title: '실시간 데이터 증강 기획', desc: '밝기, 노이즈 필터, 기하학적 증강 파이프라인 개발' },
      { id: '02', title: '데이터셋 엄격 분리', desc: 'Train, Validation, Test 셋을 엄밀하게 분리해 오버피팅 억제' },
      { id: '03', title: '다각적 평가지표 수립', desc: '정확도 외 Precision, Recall, F1-Score 다중 지표 검증' },
      { id: '04', title: '충돌 시점 감지 알고리즘', desc: '3D Conv 피처 맵을 추적하여 충돌 프레임 특정 기능 구현' },
      { id: '05', title: '사전학습 3D CNN 적용', desc: 'Kinetics로 사전학습된 ResNet3D/I3D 백본 전이학습 도입' },
      { id: '06', title: '완전 자동화 API 모듈', desc: 'FastAPI 추론 서버의 비동기 큐 개선을 통한 완전한 UI 결합' }
    ],
    elements: [
      { text: 'INDEX', x: 0.6, y: 0.5, w: 3.0, h: 0.6, fontSize: 28, color: 'D4F15D', bold: true, fontFace: 'Montaser' },
      { text: '여름학기 개선 과제', x: 1.8, y: 0.5, w: 5.0, h: 0.6, fontSize: 24, color: 'FFFFFF', bold: true, fontFace: 'Jaso Sans' }
    ]
  },
  {
    id: 14,
    type: 'outro',
    layout: 'template',
    title: '감사합니다 (Thank You)',
    elements: [
      { text: '감사합니다', x: 1.0, y: 1.8, w: 8.0, h: 1.2, fontSize: 56, color: 'D4F15D', bold: true, align: 'center', fontFace: 'Jaso Sans' },
      { text: 'THANK YOU', x: 1.0, y: 2.9, w: 8.0, h: 0.5, fontSize: 24, color: '39C5BB', bold: true, align: 'center', fontFace: 'Poppins' },
      { text: '물피도주 감지 시스템 연구 개발 및 질의응답', x: 1.0, y: 3.8, w: 8.0, h: 0.4, fontSize: 14, color: '9AA0A6', align: 'center', fontFace: 'Jaso Sans' }
    ]
  }
];
