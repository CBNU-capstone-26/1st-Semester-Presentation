import React, { useState, useEffect, useRef, useCallback } from "react";
import { slidesData } from "./data/slides";
import {
    ChevronLeft,
    ChevronRight,
    Maximize2,
    Minimize2,
    Users,
    AlertTriangle,
    Target,
    GitBranch,
    Cpu,
    Database,
    Layers,
    Sliders,
    CheckCircle,
    Activity,
    ArrowRight,
    Award,
} from "lucide-react";

// React 상태 기반의 안전한 이미지 렌더링 및 스크린샷 Fallback 컴포넌트
function ImageWithFallback({ src, label, idx }) {
    const [hasError, setHasError] = useState(false);

    if (hasError) {
        return (
            <div className="flex flex-col items-center justify-center text-center p-4 h-full text-gray-500 font-mono text-[10px] w-full">
                <svg
                    className="animate-pulse mb-2 text-[#39C5BB] mx-auto"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ marginBottom: "8px", color: "#39c5bb" }}
                >
                    <rect
                        x="3"
                        y="3"
                        width="18"
                        height="18"
                        rx="2"
                        ry="2"
                    ></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                </svg>
                <span>[ {label} ] 스크린샷 대기 중</span>
                <span className="text-[8px] text-gray-600 mt-1">
                    public/assets/ui-{idx + 1}.png
                </span>
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={label}
            className="max-h-full max-w-full object-contain"
            onError={() => setHasError(true)}
        />
    );
}

function App() {
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const slideRef = useRef(null);

    const totalSlides = slidesData.length;
    const currentSlide = slidesData[currentSlideIndex];

    // 슬라이드 네비게이션 핸들러
    const nextSlide = useCallback(() => {
        if (currentSlideIndex < totalSlides - 1) {
            setCurrentSlideIndex((prev) => prev + 1);
        }
    }, [currentSlideIndex, totalSlides]);

    const prevSlide = useCallback(() => {
        if (currentSlideIndex > 0) {
            setCurrentSlideIndex((prev) => prev - 1);
        }
    }, [currentSlideIndex]);

    // 키보드 방향키 바인딩
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") {
                nextSlide();
            } else if (e.key === "ArrowLeft" || e.key === "Backspace") {
                prevSlide();
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [nextSlide, prevSlide]);

    // 풀스크린 전환
    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            slideRef.current
                .requestFullscreen()
                .then(() => {
                    setIsFullscreen(true);
                })
                .catch((err) => {
                    console.error("Fullscreen error: ", err);
                });
        } else {
            document.exitFullscreen();
            setIsFullscreen(false);
        }
    };

    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };
        document.addEventListener("fullscreenchange", handleFullscreenChange);
        return () =>
            document.removeEventListener(
                "fullscreenchange",
                handleFullscreenChange,
            );
    }, []);

    // 각 슬라이드 종류별 렌더링 분기 함수
    const renderSlideContent = () => {
        switch (currentSlide.type) {
            case "title":
                return (
                    <div className="flex flex-col items-center justify-center h-full text-center px-6">
                        <div className="relative mb-6 animate-pulse">
                            <span
                                className="text-[120px] font-extrabold tracking-widest text-[#D4F15D] neon-glow-text"
                                style={{ fontFamily: "var(--font-title)" }}
                            >
                                SIOT
                            </span>
                            <div className="absolute -inset-1 bg-[#D4F15D] opacity-10 blur-xl rounded-full"></div>
                        </div>
                        <h1 className="text-5xl font-extrabold text-white tracking-tight mb-2">
                            {currentSlide.title}
                        </h1>
                        <p className="text-xl font-bold text-[#39C5BB] neon-glow-blue tracking-wide mb-12 uppercase">
                            Hit-and-Run Detection Service
                        </p>
                        <div className="h-[2px] w-32 bg-[#D4F15D] mb-12 opacity-60"></div>
                        <p className="text-2xl text-gray-200 tracking-wider">
                            {currentSlide.subtitle}
                        </p>
                    </div>
                );

            case "team":
                return (
                    <div className="flex flex-col h-full justify-between p-12">
                        <div>
                            <h2 className="text-4xl font-extrabold text-[#D4F15D] neon-glow-text mb-2">
                                {currentSlide.title}
                            </h2>
                            <p className="text-lg text-gray-400">
                                {currentSlide.subtitle}
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-6 my-auto">
                            {currentSlide.members.map((member, i) => (
                                <div
                                    key={i}
                                    className="glass-card p-6 flex items-start gap-4 border-l-4 border-l-[#D4F15D]"
                                >
                                    <div className="p-3 bg-gray-800 rounded-lg text-[#D4F15D]">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-1 flex items-center gap-2">
                                            {member.name}
                                            <span className="text-xs bg-[#39C5BB]/20 text-[#39C5BB] px-2 py-0.5 rounded font-normal">
                                                {member.role}
                                            </span>
                                        </h3>
                                        <p className="text-sm text-gray-400">
                                            {member.dept}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="text-right text-xs text-gray-500 font-mono">
                            SIOT Team • Capstone Design 2026
                        </div>
                    </div>
                );

            case "motivation":
                return (
                    <div className="flex flex-col h-full justify-between p-12">
                        <div>
                            <h2 className="text-4xl font-extrabold text-[#D4F15D] neon-glow-text mb-2 flex items-center gap-3">
                                <AlertTriangle
                                    className="text-[#D4F15D]"
                                    size={36}
                                />
                                {currentSlide.title}
                            </h2>
                        </div>

                        <div className="flex flex-col gap-6 my-auto max-w-4xl mx-auto w-full">
                            {currentSlide.items.map((item, i) => (
                                <div
                                    key={i}
                                    className="glass-card p-6 flex items-center gap-6 bg-slate-900/40"
                                >
                                    <div className="text-3xl font-extrabold text-[#39C5BB] font-mono opacity-80 border-r border-gray-700 pr-6">
                                        {item.num}
                                    </div>
                                    <p className="text-lg leading-relaxed text-gray-200">
                                        {item.desc}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="text-xs text-gray-500 text-right">
                            물피도주 사고 해결의 당위성 및 필요성
                        </div>
                    </div>
                );

            case "goal":
                return (
                    <div className="flex flex-col h-full justify-between p-12">
                        <div>
                            <h2 className="text-4xl font-extrabold text-[#D4F15D] neon-glow-text mb-2 flex items-center gap-3">
                                <Target className="text-[#D4F15D]" size={36} />
                                {currentSlide.title}
                            </h2>
                        </div>

                        <div className="grid grid-cols-3 gap-6 my-auto">
                            {currentSlide.items.map((item, i) => (
                                <div
                                    key={i}
                                    className="glass-card p-6 flex flex-col justify-between h-72 border-t-4 border-t-[#39C5BB]"
                                >
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-4 text-[#E2FC82]">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-gray-300 leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                    <div className="text-right text-[#D4F15D]/30 font-mono text-2xl font-black">
                                        0{i + 1}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="text-xs text-gray-500 text-right">
                            1차 자동화 분석을 통한 사회적 비용 절감
                        </div>
                    </div>
                );

            case "workflow":
                return (
                    <div className="flex flex-col h-full justify-between p-12">
                        <div>
                            <h2 className="text-4xl font-extrabold text-[#D4F15D] neon-glow-text mb-2 flex items-center gap-3">
                                <GitBranch
                                    className="text-[#D4F15D]"
                                    size={36}
                                />
                                {currentSlide.title}
                            </h2>
                        </div>

                        <div className="grid grid-cols-12 gap-8 items-center my-auto">
                            {/* 좌측 Legend 범례 */}
                            <div className="col-span-4 flex flex-col gap-3">
                                {currentSlide.legend.map((leg, i) => (
                                    <div
                                        key={i}
                                        className="glass-card p-4 border-l-4 border-l-[#39C5BB]"
                                    >
                                        <h4 className="text-sm font-bold text-[#E2FC82] mb-1">
                                            {leg.title}
                                        </h4>
                                        <div className="flex flex-wrap gap-1">
                                            {leg.techs.map((t, idx) => (
                                                <span
                                                    key={idx}
                                                    className="text-xs bg-gray-800 text-gray-300 px-2 py-0.5 rounded border border-gray-700"
                                                >
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* 우측 원본 대형 아키텍처 다이어그램 이미지 배치 */}
                            <div className="col-span-8 glass-card p-4 bg-slate-950/80 border border-[#D4F15D]/20 rounded-xl flex items-center justify-center h-[380px] overflow-hidden">
                                <img
                                    src={currentSlide.image}
                                    alt="System Architecture Diagram"
                                    className="max-h-full max-w-full object-contain rounded-lg shadow-2xl"
                                />
                            </div>
                        </div>

                        <div className="text-xs text-gray-500 text-right">
                            * 원본 아키텍처 다이어그램 레이아웃 완벽 보존
                        </div>
                    </div>
                );

            case "algorithm_flow":
                return (
                    <div className="flex flex-col h-full justify-between p-12">
                        <div>
                            <h2 className="text-4xl font-extrabold text-[#D4F15D] neon-glow-text mb-2 flex items-center gap-3">
                                <Cpu className="text-[#D4F15D]" size={36} />
                                {currentSlide.title}
                            </h2>
                        </div>

                        <div className="flex flex-row gap-4 items-center justify-between my-auto max-w-5xl mx-auto w-full">
                            {currentSlide.steps.map((step, i) => (
                                <React.Fragment key={i}>
                                    <div className="glass-card p-6 flex-1 h-56 flex flex-col justify-between border-t-4 border-t-[#D4F15D]">
                                        <div>
                                            <span className="text-xs font-mono font-bold text-[#39C5BB] block mb-2">
                                                STAGE {step.step}
                                            </span>
                                            <h3 className="text-xl font-bold text-white mb-2">
                                                {step.title}
                                            </h3>
                                            <p className="text-sm text-gray-400">
                                                {step.desc}
                                            </p>
                                        </div>
                                        <div className="flex justify-between items-center mt-4">
                                            <span className="text-2xl font-black text-gray-800 font-mono">
                                                0{i + 1}
                                            </span>
                                            <span className="h-2 w-2 rounded-full bg-[#D4F15D]"></span>
                                        </div>
                                    </div>
                                    {i < currentSlide.steps.length - 1 && (
                                        <ArrowRight
                                            className="text-[#39C5BB] animate-pulse"
                                            size={24}
                                        />
                                    )}
                                </React.Fragment>
                            ))}
                        </div>

                        <div className="text-xs text-gray-500 text-right">
                            비디오 클립 시공간 피처 딥러닝 연산 파이프라인
                        </div>
                    </div>
                );

            case "dataset":
                return (
                    <div className="flex flex-col h-full justify-between p-12">
                        <div>
                            <h2 className="text-4xl font-extrabold text-[#D4F15D] neon-glow-text mb-2 flex items-center gap-3">
                                <Database
                                    className="text-[#D4F15D]"
                                    size={36}
                                />
                                {currentSlide.title}
                            </h2>
                        </div>

                        <div className="grid grid-cols-12 gap-8 items-center my-auto">
                            <div className="col-span-5 flex flex-col gap-6">
                                <p className="text-lg text-gray-200 leading-relaxed">
                                    {currentSlide.desc}
                                </p>

                                <div className="flex flex-col gap-3">
                                    {currentSlide.stats.map((stat, i) => (
                                        <div
                                            key={i}
                                            className="glass-card p-4 flex justify-between items-center bg-gray-900/50"
                                        >
                                            <span className="text-sm text-gray-400">
                                                {stat.label}
                                            </span>
                                            <span className="text-lg font-bold text-[#E2FC82]">
                                                {stat.value}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <a
                                    href={currentSlide.sourceUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-xs text-[#39C5BB] hover:underline flex items-center gap-1 font-mono break-all"
                                >
                                    Kaggle: {currentSlide.sourceUrl}
                                </a>
                            </div>

                            <div className="col-span-7 glass-card p-4 bg-slate-950/80 border border-[#D4F15D]/20 rounded-xl">
                                <img
                                    src={currentSlide.image}
                                    alt="Dataset Overview"
                                    className="w-full max-h-[300px] object-cover rounded-lg shadow-xl"
                                />
                            </div>
                        </div>

                        <div className="text-xs text-gray-500 text-right">
                            RC카 다중 충돌 각도 시뮬레이션 기반 데이터 구축
                        </div>
                    </div>
                );

            case "preprocessing":
                return (
                    <div className="flex flex-col h-full justify-between p-12">
                        <div>
                            <h2 className="text-4xl font-extrabold text-[#D4F15D] neon-glow-text mb-2 flex items-center gap-3">
                                <Sliders className="text-[#D4F15D]" size={36} />
                                {currentSlide.title}
                            </h2>
                        </div>

                        <div className="flex flex-col gap-6 my-auto">
                            <div className="text-gray-300 max-w-4xl mx-auto flex flex-col gap-3">
                                <p className="leading-relaxed text-lg font-bold text-white">
                                    {currentSlide.desc}
                                </p>
                                <p className="leading-relaxed text-gray-400 text-sm">
                                    {currentSlide.subDesc}
                                </p>
                            </div>

                            {/* 전처리 3종 고해상도 추출 이미지 병렬 배치 */}
                            <div className="grid grid-cols-3 gap-6 max-w-5xl mx-auto w-full">
                                {currentSlide.images.map((img, i) => (
                                    <div
                                        key={i}
                                        className="glass-card p-3 flex flex-col gap-3 items-center bg-slate-900/60 border border-gray-800"
                                    >
                                        <span className="text-xs font-mono font-bold text-[#E2FC82] uppercase">
                                            {img.label}
                                        </span>
                                        <div className="w-full h-[180px] rounded overflow-hidden flex items-center justify-center bg-black">
                                            <img
                                                src={img.path}
                                                alt={img.label}
                                                className="max-h-full max-w-full object-contain"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="text-xs text-gray-500 text-right">
                            라벨 정보 기반 Bounding Box 영역 미세 모션 크롭 기술
                        </div>
                    </div>
                );

            case "backbone":
                return (
                    <div className="flex flex-col h-full justify-between p-12">
                        <div>
                            <h2 className="text-4xl font-extrabold text-[#D4F15D] neon-glow-text mb-1 flex items-center gap-3">
                                <Layers className="text-[#D4F15D]" size={36} />
                                {currentSlide.title}
                            </h2>
                            <p className="text-sm text-[#39C5BB] neon-glow-blue ml-10 font-bold">
                                {currentSlide.subtitle}
                            </p>
                        </div>

                        <div className="grid grid-cols-12 gap-8 items-center my-auto">
                            {/* 좌측 상세 설명 */}
                            <div className="col-span-4 glass-card p-6 border-l-4 border-l-[#D4F15D] h-[320px] flex flex-col justify-center">
                                <h4 className="text-lg font-bold text-white mb-4">
                                    I3D-CNN (Inflated 3D)
                                </h4>
                                <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">
                                    {currentSlide.desc}
                                </p>
                            </div>

                            {/* 우측 원본 대형 백본 구성도 다이어그램 배치 */}
                            <div className="col-span-8 glass-card p-4 bg-slate-950/80 border border-[#39C5BB]/20 rounded-xl flex items-center justify-center">
                                <img
                                    src={currentSlide.image}
                                    alt="I3D Backbone Architecture"
                                    className="max-h-[300px] w-auto object-contain rounded-lg shadow-2xl"
                                />
                            </div>
                        </div>

                        <div className="text-xs text-gray-500 text-right">
                            2D ConvNet 가중치를 시간 축으로 복제 팽창시키는 기법
                        </div>
                    </div>
                );

            case "config_performance":
                return (
                    <div className="flex flex-col h-full justify-between p-12">
                        <div>
                            <h2 className="text-4xl font-extrabold text-[#D4F15D] neon-glow-text mb-2 flex items-center gap-3">
                                <Sliders className="text-[#D4F15D]" size={36} />
                                {currentSlide.title}
                            </h2>
                        </div>

                        <div className="grid grid-cols-12 gap-6 my-auto">
                            {/* 좌측 학습 설정 (Config) */}
                            <div className="col-span-4 glass-card p-6 flex flex-col justify-between h-[340px]">
                                <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2 border-b border-gray-700 pb-2">
                                    <Sliders
                                        size={18}
                                        className="text-[#39C5BB]"
                                    />
                                    학습 세부 설정 (Config)
                                </h3>
                                <div className="flex flex-col gap-2">
                                    {currentSlide.configs.map((cfg, i) => (
                                        <div
                                            key={i}
                                            className="flex justify-between items-center text-xs py-1 border-b border-gray-800/50"
                                        >
                                            <span className="text-gray-400">
                                                {cfg.label}
                                            </span>
                                            <span className="font-mono font-bold text-white">
                                                {cfg.value}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* 우측 예측 성능 (Performance) */}
                            <div className="col-span-8 glass-card p-6 flex flex-col justify-between h-[340px]">
                                <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2 border-b border-gray-700 pb-2">
                                    <Activity
                                        size={18}
                                        className="text-[#D4F15D]"
                                    />
                                    예측 성능 지표 (Metrics)
                                </h3>
                                <div className="grid grid-cols-2 gap-4">
                                    {currentSlide.performances.map(
                                        (perf, i) => (
                                            <div
                                                key={i}
                                                className="p-4 bg-slate-900/60 rounded-lg flex flex-col justify-center items-center border border-gray-800"
                                            >
                                                <span className="text-xs text-gray-400 mb-2">
                                                    {perf.label}
                                                </span>
                                                <span
                                                    className="text-4xl font-black text-white font-mono"
                                                    style={{
                                                        color:
                                                            perf.color ===
                                                            "D4F15D"
                                                                ? "#D4F15D"
                                                                : "#39C5BB",
                                                    }}
                                                >
                                                    {perf.value}
                                                </span>
                                            </div>
                                        ),
                                    )}
                                </div>
                                <div className="mt-4 p-3 bg-black/40 rounded border border-gray-800 text-[11px] text-gray-400 leading-relaxed">
                                    {currentSlide.experimentNote}
                                </div>
                            </div>
                        </div>

                        <div className="text-xs text-gray-500 text-right">
                            Adam Optimizer 기반 최적화 및 30 Epochs 훈련
                            파라미터 구성
                        </div>
                    </div>
                );

            case "user_ui":
                return (
                    <div className="flex flex-col h-full justify-between p-12">
                        <div>
                            <h2 className="text-4xl font-extrabold text-[#D4F15D] neon-glow-text mb-2 flex items-center gap-3">
                                <CheckCircle
                                    className="text-[#D4F15D]"
                                    size={36}
                                />
                                {currentSlide.title}
                            </h2>
                            <div className="flex flex-col gap-1.5 mt-2 ml-10">
                                <p className="text-[14px] font-bold text-white leading-relaxed">
                                    {currentSlide.paragraphs[0]}
                                </p>
                                <p className="text-[12px] text-gray-400 leading-relaxed">
                                    {currentSlide.paragraphs[1]}
                                </p>
                            </div>
                        </div>

                        {/* 하단 UI 스크린샷 3장 가로 병렬 배치 */}
                        <div className="grid grid-cols-3 gap-6 my-auto max-w-5xl mx-auto w-full">
                            {currentSlide.images.map((img, i) => {
                                const label =
                                    i === 0
                                        ? "Upload Screen"
                                        : i === 1
                                          ? "Analysis Player"
                                          : "Incident Report";
                                return (
                                    <div
                                        key={i}
                                        className="glass-card p-3 flex flex-col gap-2 items-center bg-slate-900/60 border border-gray-800"
                                    >
                                        <span className="text-[10px] font-mono font-bold text-[#E2FC82] uppercase">
                                            {label}
                                        </span>
                                        <div className="w-full h-[180px] rounded overflow-hidden flex items-center justify-center bg-slate-950 border border-gray-800/50">
                                            <ImageWithFallback
                                                src={img}
                                                label={label}
                                                idx={i}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="text-xs text-gray-500 text-right">
                            비전공자 및 관제 요원 전용 원클릭 데모 포탈 시스템
                            구성
                        </div>
                    </div>
                );

            case "limitations":
                return (
                    <div className="flex flex-col h-full justify-between p-12">
                        <div>
                            <h2 className="text-4xl font-extrabold text-[#D4F15D] neon-glow-text mb-2 flex items-center gap-3">
                                <AlertTriangle
                                    className="text-[#D4F15D]"
                                    size={36}
                                />
                                {currentSlide.title}
                            </h2>
                        </div>

                        <div className="grid grid-cols-2 gap-6 my-auto max-w-5xl mx-auto w-full">
                            {currentSlide.items.map((item, i) => (
                                <div
                                    key={i}
                                    className="glass-card p-5 flex items-start gap-4 bg-slate-900/30"
                                >
                                    <div className="p-2 bg-red-950/40 rounded text-red-400 font-mono font-bold text-sm">
                                        0{i + 1}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white mb-2 text-[#E2FC82]">
                                            {item.title}
                                        </h3>
                                        <p className="text-xs text-gray-400 leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="text-xs text-gray-500 text-right">
                            현업 실무 및 엣지 연산 인프라 적용 시 극복해야 할
                            공학적 한계
                        </div>
                    </div>
                );

            case "next_tasks":
                return (
                    <div className="flex flex-col h-full justify-between p-12">
                        <div>
                            <h2 className="text-4xl font-extrabold text-[#D4F15D] neon-glow-text mb-2 flex items-center gap-3">
                                <Award className="text-[#D4F15D]" size={36} />
                                <span>
                                    <span className="text-[#D4F15D] font-mono mr-3">
                                        INDEX
                                    </span>
                                    <span className="text-white">
                                        여름학기 개선 과제
                                    </span>
                                </span>
                            </h2>
                        </div>

                        <div className="grid grid-cols-3 gap-6 my-auto max-w-5xl mx-auto w-full">
                            {currentSlide.items.map((item, i) => (
                                <div
                                    key={i}
                                    className="glass-card p-5 flex flex-col justify-between h-44 bg-slate-950/60 border border-gray-800"
                                >
                                    <div>
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-xs font-mono font-bold text-[#39C5BB]">
                                                {item.id}
                                            </span>
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#D4F15D]"></span>
                                        </div>
                                        <h3 className="text-sm font-bold text-white mb-2">
                                            {item.title}
                                        </h3>
                                        <p className="text-[11px] text-gray-400 leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="text-xs text-gray-500 text-right">
                            차기 연구 계획: 비지도 학습 기법 및 다중 비전 모델
                            결합
                        </div>
                    </div>
                );

            case "outro":
                return (
                    <div className="flex flex-col items-center justify-center h-full text-center px-6">
                        <h1 className="text-6xl font-black text-[#D4F15D] neon-glow-text tracking-wider mb-6">
                            감사합니다
                        </h1>
                        <p className="text-xl font-bold text-[#39C5BB] neon-glow-blue tracking-widest mb-16 uppercase">
                            THANK YOU
                        </p>
                        <div className="h-[2px] w-24 bg-gray-700 mb-12"></div>
                        <div className="glass-card px-8 py-4 bg-gray-900/50">
                            <p className="text-gray-300 text-sm tracking-wide">
                                물피도주 감지 시스템 연구 개발 및 질의응답
                            </p>
                        </div>
                    </div>
                );

            default:
                return <div>Slide Content not found</div>;
        }
    };

    return (
        <div className="circuit-bg w-screen h-screen select-none font-sans overflow-hidden flex flex-col justify-center items-center">
            {/* 슬라이드 프레임 */}
            <div
                ref={slideRef}
                className="relative bg-[#161920] rounded-2xl border border-gray-800 shadow-2xl overflow-hidden flex flex-col justify-between"
                style={{
                    width: 'min(95vw, 168.89vh)', // 16:9 비율을 유지하는 뷰포트 최대 너비 (95vh * 16/9)
                    height: 'min(53.44vw, 95vh)', // 16:9 비율을 유지하는 뷰포트 최대 높이 (95vw * 9/16)
                    aspectRatio: '16 / 9',
                    flexShrink: 0
                }}
            >
                {/* 상단 장식 회로선 효과 */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4F15D]/60 to-transparent"></div>

                {/* 슬라이드 내용 영역 */}
                <div className="flex-1 w-full h-full relative">
                    {renderSlideContent()}
                </div>

                {/* 하단 발표자 도구 & 컨트롤 바 */}
                <div className="h-16 border-t border-gray-800 bg-[#0F1115] px-6 flex justify-between items-center z-10">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={prevSlide}
                            disabled={currentSlideIndex === 0}
                            className="p-2 text-gray-400 hover:text-white disabled:opacity-30 disabled:hover:text-gray-400 transition"
                            title="이전 슬라이드 (Left Arrow)"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <span className="text-sm font-mono text-gray-400">
                            {String(currentSlideIndex + 1).padStart(2, "0")} /{" "}
                            {String(totalSlides).padStart(2, "0")}
                        </span>
                        <button
                            onClick={nextSlide}
                            disabled={currentSlideIndex === totalSlides - 1}
                            className="p-2 text-gray-400 hover:text-white disabled:opacity-30 disabled:hover:text-gray-400 transition"
                            title="다음 슬라이드 (Right Arrow)"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>

                    {/* 슬라이드 진행도 바 */}
                    <div className="flex-1 max-w-lg mx-6 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-[#39C5BB] to-[#D4F15D] transition-all duration-300"
                            style={{
                                width: `${((currentSlideIndex + 1) / totalSlides) * 100}%`,
                            }}
                        ></div>
                    </div>

                    <div className="flex items-center gap-4">
                        <span className="text-xs font-mono text-gray-500 uppercase tracking-widest hidden md:inline">
                            SIOT HIT-AND-RUN
                        </span>

                        <button
                            onClick={toggleFullscreen}
                            className="p-2 text-gray-400 hover:text-white transition"
                            title={
                                isFullscreen
                                    ? "전체화면 종료"
                                    : "전체화면 발표 모드"
                            }
                        >
                            {isFullscreen ? (
                                <Minimize2 size={18} />
                            ) : (
                                <Maximize2 size={18} />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* 터미널 PPT 내보내기 안내 문구 */}
            <div className="mt-4 text-center max-w-xl px-4">
                <p className="text-xs text-gray-500 font-mono">
                    * 로컬 터미널에서{" "}
                    <span className="text-[#D4F15D]">npm run export</span>{" "}
                    명령어를 실행하시면 개별 편집이 가능한 프리미엄 PPT 파일이
                    생성됩니다.
                </p>
            </div>
        </div>
    );
}

export default App;
