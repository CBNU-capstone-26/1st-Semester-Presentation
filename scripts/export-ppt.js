import PptxGenJS from 'pptxgenjs';
import { slidesData } from '../src/data/slides.js';
import path from 'path';
import fs from 'fs';

// 1. PPTXGenJS 인스턴스 생성
const pptx = new PptxGenJS();

// 2. 전체 PPT 기본 프레젠테이션 설정 (16:9 와이드스크린 표준: 10.0 x 5.625 인치)
pptx.layout = 'LAYOUT_16x9';

// 3. 글로벌 컬러 정의
const COLORS = {
  bgDark: '161920',       // 메인 어두운 배경색
  bgDarkCard: '1E222B',   // 카드 배경색
  neonGreen: 'D4F15D',    // 형광 연두 포인트
  pastelGreen: 'E2FC82',  // 보조 파스텔 그린
  neonBlue: '39C5BB',     // 포인트 네온 블루
  textWhite: 'FFFFFF',    // 타이틀 텍스트
  textGray: '9AA0A6',     // 본문 설명 회색
  borderNeon: '2D3528',   // 장식 보더 테두리
  redAlert: 'E53935'      // 한계점 빨강
};

// 4. 로컬 시스템 폰트 미설치 대응 Fallback 폰트 최적화 구조
// pptxgenjs는 CSS형식의 콤마(,) Fallback을 인식하지 못하므로 명확한 단일 시스템 폰트 명칭을 전달해야 함
// macOS 기준 고품질 기본 탑재 한글 폰트인 'Apple SD Gothic Neo'를 단일 지정하여 폰트 미설치 시에도 명품 렌더링 지원
const getBestFont = (customFont) => {
  if (customFont === 'Montaser') {
    return 'Montaser';
  }
  if (customFont === 'Jaso Sans') {
    return 'Jaso Sans';
  }
  if (customFont === 'Poppins') {
    return 'Poppins';
  }
  return 'Noto Sans KR';
};

console.log('⚡ 물피도주 감지 서비스 PPT CLI 빌더를 시작합니다...');

// 5. 슬라이드 순차 렌더링 루프
slidesData.forEach((slideData) => {
  console.log(`▶ Slide ${slideData.id}: [${slideData.title || '표지/클로징'}] 빌딩 중...`);
  
  const slide = pptx.addSlide();
  
  // 한글 단어 잘림 방지(어절 단위 줄바꿈) 및 텍스트 래핑 일괄 주입을 위한 데코레이터
  const originalAddText = slide.addText.bind(slide);
  slide.addText = (text, options = {}) => {
    return originalAddText(text, {
      wrap: true,
      lang: 'ko-KR',
      ...options
    });
  };
  
  // 5-1. 모든 슬라이드 공통 프리미엄 다크 배경 설정
  slide.background = { fill: COLORS.bgDark };

  // 5-2. 상단 네온 하이라이트 데코 라인 삽입 (장식 효과)
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 10.0,
    h: 0.05,
    fill: { type: 'solid', color: COLORS.neonGreen }
  });

  // 5-3. 템플릿/오리지널 타입별 내용 렌더링
  if (slideData.type === 'title') {
    // -------------------------------------------------------------
    // Slide 1: 타이틀 (표지)
    // -------------------------------------------------------------
    // 대형 로고 'SIOT'
    slide.addText('SIOT', {
      x: 1.0,
      y: 1.2,
      w: 8.0,
      h: 1.2,
      fontSize: 80,
      color: COLORS.neonGreen,
      fontFace: getBestFont('Montaser'),
      align: 'center',
      bold: true
    });

    // 메인 제목
    slide.addText(slideData.title, {
      x: 1.0,
      y: 2.6,
      w: 8.0,
      h: 0.6,
      fontSize: 36,
      color: COLORS.textWhite,
      fontFace: getBestFont('Jaso Sans'),
      align: 'center',
      bold: true
    });

    // 서브 제목 (영문)
    slide.addText('Hit-and-Run Detection Service', {
      x: 1.0,
      y: 3.2,
      w: 8.0,
      h: 0.4,
      fontSize: 16,
      color: COLORS.neonBlue,
      fontFace: getBestFont('Poppins'),
      align: 'center',
      bold: true
    });

    // 중간 데코 라인
    slide.addShape(pptx.ShapeType.rect, {
      x: 4.5,
      y: 3.9,
      w: 1.0,
      h: 0.02,
      fill: { type: 'solid', color: COLORS.neonGreen }
    });

    // 팀 소개 텍스트
    slide.addText(slideData.subtitle, {
      x: 1.0,
      y: 4.2,
      w: 8.0,
      h: 0.4,
      fontSize: 16,
      color: COLORS.textWhite,
      fontFace: getBestFont('Jaso Sans'),
      align: 'center'
    });

  } else if (slideData.type === 'team') {
    // -------------------------------------------------------------
    // Slide 2: 팀 소개
    // -------------------------------------------------------------
    // 헤더 타이틀
    slide.addText(slideData.title, {
      x: 0.6,
      y: 0.4,
      w: 6.0,
      h: 0.5,
      fontSize: 24,
      color: COLORS.neonGreen,
      fontFace: getBestFont('Jaso Sans'),
      bold: true
    });
    slide.addText(slideData.subtitle, {
      x: 0.6,
      y: 0.9,
      w: 8.0,
      h: 0.3,
      fontSize: 12,
      color: COLORS.textGray,
      fontFace: getBestFont('Jaso Sans')
    });

    // 2x2 그리드 팀원 카드 배치
    const grid = [
      { x: 0.6, y: 1.4 }, { x: 5.1, y: 1.4 },
      { x: 0.6, y: 3.1 }, { x: 5.1, y: 3.1 }
    ];

    slideData.members.forEach((member, idx) => {
      const pos = grid[idx];
      // 카드 배경 사각형
      slide.addShape(pptx.ShapeType.roundRect, {
        x: pos.x,
        y: pos.y,
        w: 4.3,
        h: 1.4,
        fill: { type: 'solid', color: COLORS.bgDarkCard },
        line: { color: COLORS.borderNeon, width: 1 },
        rectRadius: 0.1
      });

      // 왼쪽 포인트 바
      slide.addShape(pptx.ShapeType.rect, {
        x: pos.x,
        y: pos.y,
        w: 0.08,
        h: 1.4,
        fill: { type: 'solid', color: COLORS.neonGreen }
      });

      // 이름 및 역할
      slide.addText(member.name, {
        x: pos.x + 0.3,
        y: pos.y + 0.2,
        w: 1.8,
        h: 0.4,
        fontSize: 18,
        color: COLORS.textWhite,
        fontFace: getBestFont('Jaso Sans'),
        bold: true
      });

      slide.addText(member.role, {
        x: pos.x + 2.1,
        y: pos.y + 0.25,
        w: 2.0,
        h: 0.3,
        fontSize: 10,
        color: COLORS.neonBlue,
        fontFace: getBestFont('Jaso Sans'),
        bold: true
      });

      // 상세 소개
      slide.addText(member.dept, {
        x: pos.x + 0.3,
        y: pos.y + 0.7,
        w: 3.7,
        h: 0.5,
        fontSize: 11,
        color: COLORS.textGray,
        fontFace: getBestFont('Jaso Sans')
      });
    });

  } else if (slideData.type === 'motivation') {
    // -------------------------------------------------------------
    // Slide 3: 문제 인식 (Motivation)
    // -------------------------------------------------------------
    slide.addText(slideData.title, {
      x: 0.6,
      y: 0.4,
      w: 8.0,
      h: 0.5,
      fontSize: 24,
      color: COLORS.neonGreen,
      fontFace: getBestFont('Jaso Sans'),
      bold: true
    });

    slideData.items.forEach((item, idx) => {
      const yPos = 1.3 + idx * 1.2;
      
      // 카드 배경
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.6,
        y: yPos,
        w: 8.8,
        h: 1.0,
        fill: { type: 'solid', color: COLORS.bgDarkCard },
        rectRadius: 0.08
      });

      // 숫자 라벨
      slide.addText(item.num, {
        x: 0.9,
        y: yPos + 0.2,
        w: 0.8,
        h: 0.6,
        fontSize: 24,
        color: COLORS.neonBlue,
        fontFace: getBestFont('Poppins'),
        bold: true,
        align: 'center'
      });

      // 구분 가로줄 (실제는 세로 구분선)
      slide.addShape(pptx.ShapeType.rect, {
        x: 1.9,
        y: yPos + 0.2,
        w: 0.02,
        h: 0.6,
        fill: { type: 'solid', color: '444444' }
      });

      // 본문 텍스트
      slide.addText(item.desc, {
        x: 2.1,
        y: yPos + 0.15,
        w: 7.0,
        h: 0.7,
        fontSize: 13,
        color: COLORS.textWhite,
        fontFace: getBestFont('Jaso Sans'),
        lineSpacing: 18
      });
    });

  } else if (slideData.type === 'goal') {
    // -------------------------------------------------------------
    // Slide 4: 프로젝트 목표
    // -------------------------------------------------------------
    slide.addText(slideData.title, {
      x: 0.6,
      y: 0.4,
      w: 8.0,
      h: 0.5,
      fontSize: 24,
      color: COLORS.neonGreen,
      fontFace: getBestFont('Jaso Sans'),
      bold: true
    });

    slideData.items.forEach((item, idx) => {
      const xPos = 0.6 + idx * 3.0;

      // 목표 카드 보드
      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos,
        y: 1.3,
        w: 2.8,
        h: 3.6,
        fill: { type: 'solid', color: COLORS.bgDarkCard },
        rectRadius: 0.06
      });

      // 상단 칼라바
      slide.addShape(pptx.ShapeType.rect, {
        x: xPos,
        y: 1.3,
        w: 2.8,
        h: 0.08,
        fill: { type: 'solid', color: COLORS.neonBlue }
      });

      // 타이틀
      slide.addText(item.title, {
        x: xPos + 0.2,
        y: 1.6,
        w: 2.4,
        h: 0.6,
        fontSize: 15,
        color: COLORS.pastelGreen,
        fontFace: getBestFont('Jaso Sans'),
        bold: true
      });

      // 상세 설명
      slide.addText(item.desc, {
        x: xPos + 0.2,
        y: 2.3,
        w: 2.4,
        h: 2.0,
        fontSize: 11,
        color: COLORS.textGray,
        fontFace: getBestFont('Jaso Sans'),
        lineSpacing: 16
      });

      // 우측 하단 숫자 번호
      slide.addText(`0${idx+1}`, {
        x: xPos + 1.8,
        y: 4.3,
        w: 0.8,
        h: 0.4,
        fontSize: 20,
        color: '252B35',
        fontFace: getBestFont('Poppins'),
        bold: true,
        align: 'right'
      });
    });

  } else if (slideData.type === 'workflow') {
    // -------------------------------------------------------------
    // Slide 5: 시스템 Workflow 및 기술 스택
    // -------------------------------------------------------------
    slide.addText(slideData.title, {
      x: 0.6,
      y: 0.4,
      w: 8.0,
      h: 0.5,
      fontSize: 24,
      color: COLORS.neonGreen,
      fontFace: getBestFont('Jaso Sans'),
      bold: true
    });

    // 좌측 범례 텍스트들
    slideData.legend.forEach((leg, idx) => {
      const yPos = 1.2 + idx * 0.8;

      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.6,
        y: yPos,
        w: 3.2,
        h: 0.7,
        fill: { type: 'solid', color: COLORS.bgDarkCard },
        rectRadius: 0.05
      });

      slide.addShape(pptx.ShapeType.rect, {
        x: 0.6,
        y: yPos,
        w: 0.05,
        h: 0.7,
        fill: { type: 'solid', color: COLORS.neonBlue }
      });

      slide.addText(leg.title, {
        x: 0.8,
        y: yPos + 0.05,
        w: 2.8,
        h: 0.25,
        fontSize: 11,
        color: COLORS.pastelGreen,
        fontFace: getBestFont('Poppins'),
        bold: true
      });

      slide.addText(leg.techs.join(' • '), {
        x: 0.8,
        y: yPos + 0.35,
        w: 2.8,
        h: 0.3,
        fontSize: 10,
        color: COLORS.textGray,
        fontFace: getBestFont('Poppins')
      });
    });

    // 우측 원본 대형 아키텍처 다이어그램 이미지 배치
    const imgPath = path.join(process.cwd(), 'public', slideData.image);
    if (fs.existsSync(imgPath)) {
      slide.addImage({
        path: imgPath,
        x: 4.1,
        y: 1.2,
        w: 5.3,
        h: 3.7,
        sizing: { type: 'contain' }
      });
    }

  } else if (slideData.type === 'algorithm_flow') {
    // -------------------------------------------------------------
    // Slide 6: Algorithms Flow
    // -------------------------------------------------------------
    slide.addText(slideData.title, {
      x: 0.6,
      y: 0.4,
      w: 8.0,
      h: 0.5,
      fontSize: 24,
      color: COLORS.neonGreen,
      fontFace: getBestFont('Jaso Sans'),
      bold: true
    });

    slideData.steps.forEach((step, idx) => {
      const xPos = 0.6 + idx * 2.2;

      // 카드형 보드
      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos,
        y: 1.6,
        w: 2.0,
        h: 2.8,
        fill: { type: 'solid', color: COLORS.bgDarkCard },
        rectRadius: 0.05
      });

      slide.addShape(pptx.ShapeType.rect, {
        x: xPos,
        y: 1.6,
        w: 2.0,
        h: 0.06,
        fill: { type: 'solid', color: COLORS.neonGreen }
      });

      slide.addText(`STAGE ${step.step}`, {
        x: xPos + 0.15,
        y: 1.8,
        w: 1.7,
        h: 0.25,
        fontSize: 9,
        color: COLORS.neonBlue,
        fontFace: getBestFont('Poppins'),
        bold: true
      });

      slide.addText(step.title, {
        x: xPos + 0.15,
        y: 2.15,
        w: 1.7,
        h: 0.5,
        fontSize: 14,
        color: COLORS.textWhite,
        fontFace: getBestFont('Jaso Sans'),
        bold: true
      });

      slide.addText(step.desc, {
        x: xPos + 0.15,
        y: 2.8,
        w: 1.7,
        h: 1.0,
        fontSize: 10,
        color: COLORS.textGray,
        fontFace: getBestFont('Jaso Sans')
      });

      // 가로형 연결 화살표 데코 (마지막 노드가 아닐 경우에만)
      if (idx < slideData.steps.length - 1) {
        slide.addText('▶', {
          x: xPos + 2.02,
          y: 2.8,
          w: 0.16,
          h: 0.3,
          fontSize: 11,
          color: COLORS.neonBlue,
          align: 'center'
        });
      }
    });

  } else if (slideData.type === 'dataset') {
    // -------------------------------------------------------------
    // Slide 7: 데이터셋 구성
    // -------------------------------------------------------------
    slide.addText(slideData.title, {
      x: 0.6,
      y: 0.4,
      w: 8.0,
      h: 0.5,
      fontSize: 24,
      color: COLORS.neonGreen,
      fontFace: getBestFont('Jaso Sans'),
      bold: true
    });

    // 좌측 설명 및 스탯 카드
    slide.addText(slideData.desc, {
      x: 0.6,
      y: 1.2,
      w: 4.0,
      h: 1.0,
      fontSize: 13,
      color: COLORS.textWhite,
      fontFace: getBestFont('Jaso Sans'),
      lineSpacing: 20
    });

    slideData.stats.forEach((stat, idx) => {
      const yPos = 2.4 + idx * 0.9;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.6,
        y: yPos,
        w: 4.0,
        h: 0.7,
        fill: { type: 'solid', color: COLORS.bgDarkCard },
        rectRadius: 0.05
      });

      slide.addText(stat.label, {
        x: 0.8,
        y: yPos + 0.1,
        w: 3.6,
        h: 0.25,
        fontSize: 10,
        color: COLORS.textGray,
        fontFace: getBestFont('Jaso Sans')
      });

      slide.addText(stat.value, {
        x: 0.8,
        y: yPos + 0.32,
        w: 3.6,
        h: 0.3,
        fontSize: 13,
        color: COLORS.pastelGreen,
        fontFace: getBestFont('Jaso Sans'),
        bold: true
      });
    });

    // 대규모 데이터 소스 URL
    slide.addText(`Source URL: ${slideData.sourceUrl}`, {
      x: 0.6,
      y: 4.3,
      w: 4.0,
      h: 0.3,
      fontSize: 8,
      color: COLORS.neonBlue,
      fontFace: getBestFont('Poppins')
    });

    // 우측 원본 대형 이미지 배치
    const imgPath = path.join(process.cwd(), 'public', slideData.image);
    if (fs.existsSync(imgPath)) {
      slide.addImage({
        path: imgPath,
        x: 4.9,
        y: 1.2,
        w: 4.5,
        h: 3.7,
        sizing: { type: 'contain' }
      });
    }

  } else if (slideData.type === 'preprocessing') {
    // -------------------------------------------------------------
    // Slide 8: 데이터 전처리
    // -------------------------------------------------------------
    slide.addText(slideData.title, {
      x: 0.6,
      y: 0.4,
      w: 8.0,
      h: 0.5,
      fontSize: 24,
      color: COLORS.neonGreen,
      fontFace: getBestFont('Jaso Sans'),
      bold: true
    });

    // 상단 설명 단락
    slide.addText(slideData.desc, {
      x: 0.6,
      y: 1.0,
      w: 8.8,
      h: 0.4,
      fontSize: 11,
      color: COLORS.textWhite,
      fontFace: getBestFont('Jaso Sans'),
      bold: true
    });

    slide.addText(slideData.subDesc, {
      x: 0.6,
      y: 1.45,
      w: 8.8,
      h: 0.4,
      fontSize: 9.5,
      color: COLORS.textGray,
      fontFace: getBestFont('Jaso Sans'),
      lineSpacing: 14
    });

    // 하단 3종 전처리 이미지 나열 레이아웃
    slideData.images.forEach((img, idx) => {
      const xPos = 0.6 + idx * 3.0;

      // 이미지 외곽 카드 프레임
      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos,
        y: 2.0,
        w: 2.8,
        h: 2.8,
        fill: { type: 'solid', color: COLORS.bgDarkCard },
        line: { color: COLORS.borderNeon, width: 1 },
        rectRadius: 0.05
      });

      // 이미지 라벨
      slide.addText(img.label, {
        x: xPos + 0.1,
        y: 2.1,
        w: 2.6,
        h: 0.25,
        fontSize: 9,
        color: COLORS.pastelGreen,
        fontFace: getBestFont('Poppins'),
        bold: true,
        align: 'center'
      });

      // 실제 이미지 임베딩
      const imgPath = path.join(process.cwd(), 'public', img.path);
      if (fs.existsSync(imgPath)) {
        slide.addImage({
          path: imgPath,
          x: xPos + 0.15,
          y: 2.4,
          w: 2.5,
          h: 2.3,
          sizing: { type: 'contain' }
        });
      }
    });

  } else if (slideData.type === 'backbone') {
    // -------------------------------------------------------------
    // Slide 9: 물피도주 감지 AI (백본 네트워크)
    // -------------------------------------------------------------
    slide.addText(slideData.title, {
      x: 0.6,
      y: 0.4,
      w: 6.0,
      h: 0.5,
      fontSize: 24,
      color: COLORS.neonGreen,
      fontFace: getBestFont('Jaso Sans'),
      bold: true
    });

    slide.addText(slideData.subtitle, {
      x: 0.6,
      y: 0.9,
      w: 6.0,
      h: 0.3,
      fontSize: 14,
      color: COLORS.neonBlue,
      fontFace: getBestFont('Jaso Sans'),
      bold: true
    });

    // 좌측 설명 보드
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.6,
      y: 1.4,
      w: 3.2,
      h: 3.5,
      fill: { type: 'solid', color: COLORS.bgDarkCard },
      rectRadius: 0.06
    });

    slide.addShape(pptx.ShapeType.rect, {
      x: 0.6,
      y: 1.4,
      w: 0.06,
      h: 3.5,
      fill: { type: 'solid', color: COLORS.neonGreen }
    });

    slide.addText('I3D-CNN (Inflated 3D)', {
      x: 0.8,
      y: 1.7,
      w: 2.8,
      h: 0.4,
      fontSize: 16,
      color: COLORS.textWhite,
      fontFace: getBestFont('Poppins'),
      bold: true
    });

    slide.addText(slideData.desc, {
      x: 0.8,
      y: 2.3,
      w: 2.8,
      h: 2.4,
      fontSize: 11,
      color: COLORS.textGray,
      fontFace: getBestFont('Jaso Sans'),
      lineSpacing: 18
    });

    // 우측 원본 대형 아키텍처 플로우차트 이미지
    const imgPath = path.join(process.cwd(), 'public', slideData.image);
    if (fs.existsSync(imgPath)) {
      slide.addImage({
        path: imgPath,
        x: 4.1,
        y: 1.4,
        w: 5.3,
        h: 3.5,
        sizing: { type: 'contain' }
      });
    }

  } else if (slideData.type === 'config_performance') {
    // -------------------------------------------------------------
    // Slide 10: 학습 설정 및 예측 성능 (VS)
    // -------------------------------------------------------------
    slide.addText(slideData.title, {
      x: 0.6,
      y: 0.4,
      w: 8.0,
      h: 0.5,
      fontSize: 24,
      color: COLORS.neonGreen,
      fontFace: getBestFont('Jaso Sans'),
      bold: true
    });

    // 좌측 설정 카드
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.6,
      y: 1.2,
      w: 3.5,
      h: 3.8,
      fill: { type: 'solid', color: COLORS.bgDarkCard },
      rectRadius: 0.05
    });

    slide.addText('학습 세부 설정 (Config)', {
      x: 0.8,
      y: 1.4,
      w: 3.1,
      h: 0.35,
      fontSize: 13,
      color: COLORS.pastelGreen,
      fontFace: getBestFont('Jaso Sans'),
      bold: true
    });

    slideData.configs.forEach((cfg, idx) => {
      const yOffset = 1.9 + idx * 0.45;
      slide.addText(cfg.label, {
        x: 0.8,
        y: yOffset,
        w: 1.8,
        h: 0.3,
        fontSize: 10,
        color: COLORS.textGray,
        fontFace: getBestFont('Jaso Sans')
      });
      slide.addText(cfg.value, {
        x: 2.2,
        y: yOffset,
        w: 1.7,
        h: 0.3,
        fontSize: 10.5,
        color: COLORS.textWhite,
        fontFace: getBestFont('Poppins'),
        bold: true,
        align: 'right'
      });
    });

    // 우측 성능 카드
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 4.4,
      y: 1.2,
      w: 5.0,
      h: 3.8,
      fill: { type: 'solid', color: COLORS.bgDarkCard },
      rectRadius: 0.05
    });

    slide.addText('예측 성능 지표 (Metrics)', {
      x: 4.6,
      y: 1.4,
      w: 4.6,
      h: 0.35,
      fontSize: 13,
      color: COLORS.neonBlue,
      fontFace: getBestFont('Jaso Sans'),
      bold: true
    });

    // 두 개의 성능 수치 카드
    slideData.performances.forEach((perf, idx) => {
      const xOffset = 4.65 + idx * 2.3;
      
      slide.addShape(pptx.ShapeType.roundRect, {
        x: xOffset,
        y: 1.9,
        w: 2.1,
        h: 1.2,
        fill: { type: 'solid', color: COLORS.bgDark },
        rectRadius: 0.05
      });

      slide.addText(perf.label, {
        x: xOffset + 0.1,
        y: 2.05,
        w: 1.9,
        h: 0.25,
        fontSize: 9,
        color: COLORS.textGray,
        fontFace: getBestFont('Jaso Sans'),
        align: 'center'
      });

      slide.addText(perf.value, {
        x: xOffset + 0.1,
        y: 2.35,
        w: 1.9,
        h: 0.6,
        fontSize: 28,
        color: perf.color === 'D4F15D' ? COLORS.neonGreen : COLORS.neonBlue,
        fontFace: getBestFont('Poppins'),
        bold: true,
        align: 'center'
      });
    });

    // 하단 실험 결과 요약
    slide.addText(slideData.experimentNote, {
      x: 4.6,
      y: 3.3,
      w: 4.6,
      h: 1.5,
      fontSize: 8.5,
      color: COLORS.textGray,
      fontFace: getBestFont('Jaso Sans'),
      lineSpacing: 14
    });

  } else if (slideData.type === 'user_ui') {
    // -------------------------------------------------------------
    // Slide 11: 사용자 UI 소개
    // -------------------------------------------------------------
    // 대형 타이틀
    slide.addText(slideData.title, {
      x: 0.6,
      y: 0.4,
      w: 8.0,
      h: 0.5,
      fontSize: 24,
      color: COLORS.neonGreen,
      fontFace: getBestFont('Jaso Sans'),
      bold: true
    });

    // 두 줄 본문 설명
    slide.addText(slideData.paragraphs[0], {
      x: 0.6,
      y: 1.0,
      w: 8.8,
      h: 0.35,
      fontSize: 13,
      color: COLORS.textWhite,
      fontFace: getBestFont('Jaso Sans'),
      bold: true
    });

    slide.addText(slideData.paragraphs[1], {
      x: 0.6,
      y: 1.4,
      w: 8.8,
      h: 0.4,
      fontSize: 11,
      color: COLORS.textGray,
      fontFace: getBestFont('Jaso Sans')
    });

    // 하단 UI 스크린샷 3장 가로 병렬 배치
    slideData.images.forEach((img, idx) => {
      const xPos = 0.6 + idx * 3.0;
      const label = idx === 0 ? 'Upload Screen' : idx === 1 ? 'Analysis Player' : 'Incident Report';

      // 외곽 카드 프레임
      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos,
        y: 2.0,
        w: 2.8,
        h: 2.8,
        fill: { type: 'solid', color: COLORS.bgDarkCard },
        line: { color: COLORS.borderNeon, width: 1 },
        rectRadius: 0.05
      });

      // 스크린샷 제목 라벨
      slide.addText(label, {
        x: xPos + 0.1,
        y: 2.1,
        w: 2.6,
        h: 0.25,
        fontSize: 9,
        color: COLORS.pastelGreen,
        fontFace: getBestFont('Poppins'),
        bold: true,
        align: 'center'
      });

      // 로컬 디바이스 이미지 존재 시 로딩, 부재 시 깔끔한 대기 플레이스홀더 출력
      const imgPath = path.join(process.cwd(), 'public', img);
      if (fs.existsSync(imgPath)) {
        slide.addImage({
          path: imgPath,
          x: xPos + 0.15,
          y: 2.4,
          w: 2.5,
          h: 2.3,
          sizing: { type: 'contain' }
        });
      } else {
        // 플레이스홀더 카드 디자인
        slide.addShape(pptx.ShapeType.rect, {
          x: xPos + 0.15,
          y: 2.4,
          w: 2.5,
          h: 2.3,
          fill: { type: 'solid', color: '0F1115' },
          line: { color: '333333', width: 1 }
        });
        slide.addText(`[ ${label} ]\n스크린샷 대기 중\n\nassets/ui-${idx+1}.png`, {
          x: xPos + 0.2,
          y: 2.9,
          w: 2.4,
          h: 1.2,
          fontSize: 9,
          color: '5F6368',
          fontFace: getBestFont('Poppins'),
          align: 'center'
        });
      }
    });

  } else if (slideData.type === 'limitations') {
    // -------------------------------------------------------------
    // Slide 12: 현재 한계점
    // -------------------------------------------------------------
    slide.addText(slideData.title, {
      x: 0.6,
      y: 0.4,
      w: 8.0,
      h: 0.5,
      fontSize: 24,
      color: COLORS.neonGreen,
      fontFace: getBestFont('Jaso Sans'),
      bold: true
    });

    const grid = [
      { x: 0.6, y: 1.2 }, { x: 5.1, y: 1.2 },
      { x: 0.6, y: 3.1 }, { x: 5.1, y: 3.1 }
    ];

    slideData.items.forEach((item, idx) => {
      const pos = grid[idx];

      slide.addShape(pptx.ShapeType.roundRect, {
        x: pos.x,
        y: pos.y,
        w: 4.3,
        h: 1.7,
        fill: { type: 'solid', color: COLORS.bgDarkCard },
        rectRadius: 0.05
      });

      // 숫자 아이콘
      slide.addText(`0${idx+1}`, {
        x: pos.x + 0.2,
        y: pos.y + 0.2,
        w: 0.4,
        h: 0.4,
        fontSize: 10,
        color: COLORS.neonBlue,
        fontFace: getBestFont('Poppins'),
        bold: true,
        align: 'center'
      });

      slide.addText(item.title, {
        x: pos.x + 0.7,
        y: pos.y + 0.15,
        w: 3.4,
        h: 0.35,
        fontSize: 13,
        color: COLORS.pastelGreen,
        fontFace: getBestFont('Jaso Sans'),
        bold: true
      });

      slide.addText(item.desc, {
        x: pos.x + 0.7,
        y: pos.y + 0.55,
        w: 3.4,
        h: 1.0,
        fontSize: 9.5,
        color: COLORS.textGray,
        fontFace: getBestFont('Jaso Sans'),
        lineSpacing: 14
      });
    });

  } else if (slideData.type === 'next_tasks') {
    // -------------------------------------------------------------
    // Slide 13: INDEX 여름학기 개선 과제
    // -------------------------------------------------------------
    // 'INDEX' 텍스트
    slide.addText('INDEX', {
      x: 0.6,
      y: 0.4,
      w: 1.8,
      h: 0.5,
      fontSize: 24,
      color: COLORS.neonGreen,
      fontFace: getBestFont('Montaser'),
      bold: true
    });

    // 개선과제 타이틀
    slide.addText('여름학기 개선 과제', {
      x: 1.9,
      y: 0.4,
      w: 5.0,
      h: 0.5,
      fontSize: 22,
      color: COLORS.textWhite,
      fontFace: getBestFont('Jaso Sans'),
      bold: true
    });

    // 3x2 그리드 배열 카드
    const grid3x2 = [
      { x: 0.6, y: 1.2 }, { x: 3.7, y: 1.2 }, { x: 6.8, y: 1.2 },
      { x: 0.6, y: 3.1 }, { x: 3.7, y: 3.1 }, { x: 6.8, y: 3.1 }
    ];

    slideData.items.forEach((item, idx) => {
      const pos = grid3x2[idx];

      slide.addShape(pptx.ShapeType.roundRect, {
        x: pos.x,
        y: pos.y,
        w: 2.6,
        h: 1.7,
        fill: { type: 'solid', color: COLORS.bgDarkCard },
        rectRadius: 0.05
      });

      slide.addText(item.id, {
        x: pos.x + 0.15,
        y: pos.y + 0.15,
        w: 0.5,
        h: 0.25,
        fontSize: 9,
        color: COLORS.neonBlue,
        fontFace: getBestFont('Poppins'),
        bold: true
      });

      slide.addText(item.title, {
        x: pos.x + 0.15,
        y: 0.45 + pos.y,
        w: 2.3,
        h: 0.35,
        fontSize: 11.5,
        color: COLORS.textWhite,
        fontFace: getBestFont('Jaso Sans'),
        bold: true
      });

      slide.addText(item.desc, {
        x: pos.x + 0.15,
        y: 0.85 + pos.y,
        w: 2.3,
        h: 0.7,
        fontSize: 9,
        color: COLORS.textGray,
        fontFace: getBestFont('Jaso Sans'),
        lineSpacing: 13
      });
    });

  } else if (slideData.type === 'outro') {
    // -------------------------------------------------------------
    // Slide 14: 클로징 (감사합니다)
    // -------------------------------------------------------------
    slide.addText('감사합니다', {
      x: 1.0,
      y: 1.5,
      w: 8.0,
      h: 1.0,
      fontSize: 52,
      color: COLORS.neonGreen,
      fontFace: getBestFont('Jaso Sans'),
      align: 'center',
      bold: true
    });

    slide.addText('THANK YOU', {
      x: 1.0,
      y: 2.5,
      w: 8.0,
      h: 0.4,
      fontSize: 20,
      color: COLORS.neonBlue,
      fontFace: getBestFont('Poppins'),
      align: 'center',
      bold: true
    });

    slide.addShape(pptx.ShapeType.rect, {
      x: 4.5,
      y: 3.2,
      w: 1.0,
      h: 0.02,
      fill: { type: 'solid', color: '444444' }
    });

    // 하단 카드
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 2.5,
      y: 3.6,
      w: 5.0,
      h: 0.7,
      fill: { type: 'solid', color: COLORS.bgDarkCard },
      rectRadius: 0.05
    });

    slide.addText('물피도주 감지 시스템 연구 개발 및 질의응답', {
      x: 2.6,
      y: 3.8,
      w: 4.8,
      h: 0.3,
      fontSize: 12,
      color: COLORS.textGray,
      fontFace: getBestFont('Jaso Sans'),
      align: 'center'
    });
  }
});

// 6. 로컬 디렉토리에 PPTX 파일 저장
const outPath = path.join(process.cwd(), '물피도주_감지_서비스_발표자료.pptx');
pptx.writeFile({ fileName: outPath })
  .then(() => {
    console.log(`\n🎉 성공적으로 PPT 파일이 내보내졌습니다!`);
    console.log(`💾 저장 위치: ${outPath}`);
    console.log(`💡 이 PPT는 개별 텍스트 박스로 빌드되어 마이크로소프트 파워포인트나 키노트에서 완벽히 2차 수정이 가능합니다.`);
  })
  .catch((err) => {
    console.error(`\n❌ PPT 파일 빌딩 중 치명적인 에러가 발생했습니다:`, err);
  });
