"use client";
import React, { useState } from 'react';

export default function FitnessPage() {
  // 시설 및 방역 시스템 데이터 배열
  const facilities = [
    {
      id: 'A',
      title: 'A구역 (1층) : 전문 재활 센터',
      desc: '오직 반려견의 신체 회복과 건강 증진에 집중할 수 있도록 설계된 전문 피트니스 공간입니다. 철저한 예약제로 운영되어 프라이빗한 케어가 가능합니다.',
      features: [
        '일반 반려견 전용 실내 운동 시설',
        '관절 무리 없는 수중 치료실 및 최신 재활 장비',
        '프라이버시가 보장되는 1:1 전문 상담실'
      ],
      image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=1000&auto=format&fit=crop'
    },
    {
      id: 'B',
      title: 'B구역 (2층) : 실내 어질리티 존',
      desc: '날씨와 상관없이 다양한 어질리티 기구와 밸런스 볼을 활용해 활동적인 피트니스가 가능한 넓은 실내 공간입니다.',
      features: [
        '관절 보호를 위한 충격 흡수 특수 매트 시공',
        '체급별 맞춤형 난이도의 어질리티 코스',
        '그룹 피트니스 및 보호자 동반 클래스 진행'
      ],
      image: 'https://images.unsplash.com/photo-1527526029430-319f10814151?q=80&w=1000&auto=format&fit=crop'
    },
    {
      id: 'C',
      title: 'C구역 (야외) : 힐링 천연 잔디장',
      desc: '천연 잔디 위에서 뛰놀며 스트레스를 해소하고, 유기견 친구들과 자연스러운 사회화 및 교감을 나눌 수 있는 야외 공간입니다.',
      features: [
        '정기적인 진드기 및 해충 방제 처리된 친환경 잔디',
        '소형견과 중대형견이 완벽히 분리된 안전 펜스',
        '보호자와 함께 휴식할 수 있는 테라스 라운지'
      ],
      image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?q=80&w=1000&auto=format&fit=crop'
    },
    {
      id: 'Quarantine',
      title: '안심 방역 시스템',
      desc: '면역력이 약한 노령견이나 유기견도 교차 감염 걱정 없이 안전하게 이용할 수 있도록 병원급 위생 및 방역 시스템을 가동합니다.',
      features: [
        '24시간 공기 살균 및 공간 해충 방제 시스템 가동',
        '매 타임 종료 후 사용 기구 의료용 철저 소독',
        '입장 전 체온 측정 및 기본 건강 상태 체크 의무화'
      ],
      image: 'https://images.unsplash.com/photo-1583947581924-860bda6a26df?q=80&w=1000&auto=format&fit=crop'
    }
  ];

  const [currentFacility, setCurrentFacility] = useState(0);

  const nextFacility = () => {
    setCurrentFacility((prev) => (prev + 1) % facilities.length);
  };

  const prevFacility = () => {
    setCurrentFacility((prev) => (prev === 0 ? facilities.length - 1 : prev - 1));
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      
      {/* 1. Navbar (내부 페이지용 네비게이션바 - 배경색 추가) */}
      <nav className="w-full z-50 p-6 md:px-12 flex justify-between items-center bg-black text-white sticky top-0">
        <a href="/">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-wider cursor-pointer">
          FitandPaws
        </h1>
        </a>
        <ul className="hidden md:flex space-x-8 text-sm md:text-base font-medium">
        <a href="/">
          <li className="cursor-pointer hover:text-yellow-300 transition-colors">홈</li>
        </a>
          <li className="cursor-pointer text-yellow-300 transition-colors">피트니스</li>
        <a href="/family">
          <li className="cursor-pointer hover:text-yellow-300 transition-colors">가족 찾기</li>
        </a>
        </ul>
      </nav>

      {/* 2. Hero Section (상단 메인 배너) */}
      <section className="relative w-full h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden">
        {/* 활기찬 강아지 배경 이미지 */}
        <div 
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544568100-847a948585b9?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center"
        ></div>
        <div className="absolute inset-0 bg-black/60"></div>
        
        <div className="relative z-10 text-center text-white px-4">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
            맞춤형 애견 피트니스
          </h2>
          <p className="text-lg md:text-2xl font-light text-gray-200">
            고령화 시대, 반려견의 건강한 에너지를 위한 전문 재활 솔루션
          </p>
        </div>
      </section>

      {/* 3. Core Services Section (핵심 서비스 3가지) */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">차별화된 프로그램</h3>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 카드 1 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6 text-2xl">
              🏃‍♂️
            </div>
            <h4 className="text-xl font-bold mb-3">맞춤형 재활</h4>
            <p className="text-gray-600 leading-relaxed">
              반려견 상태별 1:1 맞춤 운동 처방을 진행합니다. 수중 러닝머신 기반 재활 운동과 밸런스볼, 근력 강화 스트레칭을 병행합니다.
            </p>
          </div>
          {/* 카드 2 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
            <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 text-2xl">
              🧘‍♀️
            </div>
            <h4 className="text-xl font-bold mb-3">심리 안정 및 행동 관리</h4>
            <p className="text-gray-600 leading-relaxed">
              둔감화 교육 및 사회화 프로그램을 통해 낯선 환경에 적응합니다. 운동 후 마사지와 아로마테라피로 스트레스 완화를 돕습니다.
            </p>
          </div>
          {/* 카드 3 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
            <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-6 text-2xl">
              👨‍👩‍👧‍👦
            </div>
            <h4 className="text-xl font-bold mb-3">보호자 세미나</h4>
            <p className="text-gray-600 leading-relaxed">
              가정 내 운동 방법 상담 및 건강관리 세미나를 정기적으로 운영합니다. 보호자 동반 체험형 일일 클래스로 교감을 나눕니다.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Facilities Section (공간 안내) - overflow-hidden 제거 */}
      <section className="bg-white py-20 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">FitandPaws 공간 안내</h3>
              <p className="text-gray-500 text-lg">최상의 케어를 위한 구역별 맞춤 시설과 철저한 방역 시스템</p>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-12 relative bg-gray-50 rounded-3xl p-6 md:p-10 shadow-sm border border-gray-100">
            
            {/* 왼쪽 이동 화살표 - 위치 및 z-index 조정 */}
            <button 
              onClick={prevFacility}
              className="absolute -left-3 md:-left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:text-blue-600 hover:scale-110 transition-all z-20 border border-gray-200"
              aria-label="이전 구역"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
              </svg>
            </button>

            {/* 이미지 영역 */}
            <div className="w-full md:w-1/2 overflow-hidden rounded-2xl relative">
              <img 
                src={facilities[currentFacility].image} 
                alt={facilities[currentFacility].title} 
                className="rounded-2xl shadow-md object-cover h-[350px] md:h-[450px] w-full animate-[fadeIn_0.5s_ease-in-out]"
                key={facilities[currentFacility].id}
              />
              {/* 인디케이터 (점) */}
              <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
                {facilities.map((_, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => setCurrentFacility(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${currentFacility === idx ? 'bg-blue-600 w-6' : 'bg-white/80 hover:bg-white'}`}
                  />
                ))}
              </div>
            </div>

            {/* 텍스트 영역 */}
            <div className="w-full md:w-1/2 min-h-[300px] flex flex-col justify-center animate-[fadeIn_0.5s_ease-in-out]" key={`text-${facilities[currentFacility].id}`}>
              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-blue-900 border-b-2 border-blue-200 pb-4 inline-block self-start">
                {facilities[currentFacility].title}
              </h3>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed h-auto md:h-24">
                {facilities[currentFacility].desc}
              </p>
              <ul className="space-y-4 bg-white p-6 rounded-xl shadow-sm border border-gray-50">
                {facilities[currentFacility].features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-gray-700">
                    <span className="text-blue-500 mr-3 mt-1">✔</span> 
                    <span className="leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 오른쪽 이동 화살표 - 위치 및 z-index 조정 */}
            <button 
              onClick={nextFacility}
              className="absolute -right-3 md:-right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:text-blue-600 hover:scale-110 transition-all z-20 border border-gray-200"
              aria-label="다음 구역"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </button>
            
          </div>
        </div>
      </section>

      <section className="py-20 px-6 md:px-12 max-w-5xl mx-auto">
        <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">서비스 이용 안내</h3>
            <p className="text-gray-500">모든 프로그램은 부가세(VAT) 포함 가격입니다.</p>
        </div>
        
        <div className="overflow-x-auto bg-white rounded-2xl shadow-sm border border-gray-200">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700 border-b border-gray-200">
                <th className="p-5 font-semibold text-lg whitespace-nowrap">서비스 구분</th>
                <th className="p-5 font-semibold text-lg hidden md:table-cell">내용</th>
                <th className="p-5 font-semibold text-lg whitespace-nowrap text-right">가격</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="p-5 font-medium text-gray-900">수중 재활 (1회)</td>
                <td className="p-5 text-gray-600 hidden md:table-cell">수중 러닝머신 + 전문가 지도 (60분)</td>
                <td className="p-5 font-bold text-blue-600 text-right">50,000원</td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="p-5 font-medium text-gray-900">수중 재활 패키지</td>
                <td className="p-5 text-gray-600 hidden md:table-cell">수중 러닝머신 10회 이용권 <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded ml-2">14% 할인</span></td>
                <td className="p-5 font-bold text-blue-600 text-right">430,000원</td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="p-5 font-medium text-gray-900">재활 운동 프로그램 (1회)</td>
                <td className="p-5 text-gray-600 hidden md:table-cell">밸런스볼, 근력 강화 등 (60분)</td>
                <td className="p-5 font-bold text-blue-600 text-right">40,000원</td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="p-5 font-medium text-gray-900">종합 재활 패키지 (월정액)</td>
                <td className="p-5 text-gray-600 hidden md:table-cell">수중 + 육상 복합 프로그램, 주 3회</td>
                <td className="p-5 font-bold text-blue-600 text-right">450,000원</td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="p-5 font-medium text-gray-900">1일 체험 클래스</td>
                <td className="p-5 text-gray-600 hidden md:table-cell">보호자 동반, 기초 재활 체험 (60분)</td>
                <td className="p-5 font-bold text-blue-600 text-right">30,000원</td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="p-5 font-medium text-gray-900">마사지·이완 프로그램</td>
                <td className="p-5 text-gray-600 hidden md:table-cell">운동 후 마사지, 아로마테라피 (20분)</td>
                <td className="p-5 font-bold text-blue-600 text-right">20,000원</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        {/* 예약 버튼 */}
        <div className="mt-12 text-center">
          <button className="px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
            프로그램 예약하기
          </button>
        </div>
      </section>

    </div>
  );
}