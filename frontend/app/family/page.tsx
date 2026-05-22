"use client";
import React, { useState } from 'react';

export default function AdoptionPage() {
  // 유기견 더미 데이터
  const dogs = [
    {
      id: 1,
      name: '보리',
      breed: '꼬똥 드 툴레아 믹스',
      weight: '5.2kg',
      age: '2살',
      gender: '여아',
      image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1000&auto=format&fit=crop',
      status: '입양 대기중',
      size: '소형',
      desc: '사람을 너무 좋아하는 애교쟁이 보리입니다. 낯선 환경에서도 금방 적응하는 활발한 성격이에요.'
    },
    {
      id: 2,
      name: '초코',
      breed: '토이 푸들',
      weight: '3.8kg',
      age: '1살 추정',
      gender: '남아',
      image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1000&auto=format&fit=crop',
      status: '입양 대기중',
      size: '소형',
      desc: '에너지가 넘치고 공놀이를 좋아해요. 슬개골 수술 후 현재 A구역에서 완벽하게 재활을 마쳤습니다!'
    },
    {
      id: 3,
      name: '마루',
      breed: '골든 리트리버',
      weight: '28.5kg',
      age: '3살',
      gender: '남아',
      image: 'https://images.unsplash.com/photo-1605897472359-85e4b94d685d?q=80&w=1000&auto=format&fit=crop',
      status: '상담 진행중',
      size: '대형',
      desc: '순하고 듬직한 마루입니다. 다른 강아지 친구들과도 아주 잘 지내는 평화주의자예요.'
    },
    {
      id: 4,
      name: '망고',
      breed: '웰시코기 믹스',
      weight: '12.4kg',
      age: '4살',
      gender: '여아',
      image: 'https://images.unsplash.com/photo-1519098901909-b1553a1190af?q=80&w=1000&auto=format&fit=crop',
      status: '입양 대기중',
      size: '중형',
      desc: '짧은 다리로 총총 걷는 모습이 매력적이에요. 현재 다이어트 피트니스 프로그램을 성실히 받고 있습니다.'
    },
    {
      id: 5,
      name: '단추',
      breed: '테리어 믹스',
      weight: '6.1kg',
      age: '6개월',
      gender: '남아',
      image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=1000&auto=format&fit=crop',
      status: '입양 대기중',
      size: '소형',
      desc: '호기심 많고 똑똑한 꼬마 단추입니다. 기본 예절 교육과 둔감화 훈련을 훌륭하게 소화하고 있어요.'
    },
    {
      id: 6,
      name: '해피',
      breed: '비글 믹스',
      weight: '10.5kg',
      age: '5살',
      gender: '여아',
      image: 'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?q=80&w=1000&auto=format&fit=crop',
      status: '입양 완료 🎉',
      size: '중형',
      desc: '조금 소심하지만 마음을 열면 한없이 다정한 해피입니다. 조용하고 차분한 가족을 기다려요.'
    }
  ];

  const [filter, setFilter] = useState('전체');

  const filteredDogs = filter === '전체' 
    ? dogs 
    : dogs.filter(dog => dog.size === filter);

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-gray-800">
      
      {/* 1. Navbar */}
      <nav className="w-full z-50 p-6 md:px-12 flex justify-between items-center bg-white shadow-sm sticky top-0">
      <a href="/">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-wider text-green-800 cursor-pointer">
          FitandPaws
        </h1>
        </a>
        <ul className="hidden md:flex space-x-8 text-sm md:text-base font-medium text-gray-600">
        <a href="/">
          <li className="cursor-pointer hover:text-green-700 transition-colors">홈</li>
        </a>
        <a href="/fitness">
          <li className="cursor-pointer hover:text-green-700 transition-colors">피트니스</li>
        </a>
          <li className="cursor-pointer text-green-700 font-bold transition-colors">가족 찾기</li>
        </ul>
      </nav>

      {/* 2. Hero Section (이미지 슬라이더 스타일 배너) */}
      <section className="relative w-full h-[500px] md:h-[600px] flex items-center my-4 md:my-8 max-w-[95%] md:max-w-7xl mx-auto rounded-3xl overflow-hidden shadow-lg">
        {/* 배경 이미지 (고화질 강아지 사진) */}
        <div 
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center"
        ></div>
        {/* 텍스트 가독성을 위한 어두운 오버레이 */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* 텍스트 컨텐츠 영역 */}
        <div className="relative z-10 w-full px-8 md:px-24">
          <div className="flex flex-col items-start">
            
            {/* 강조된 제목 (브라운 톤 하이라이트 배경) */}
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight flex flex-col items-start gap-2 md:gap-4">
              <span className="bg-[#A47B62] text-white px-5 py-2.5 leading-tight shadow-md">
                당신에게 오기까지
              </span>
              <span className="bg-[#A47B62] text-white px-5 py-2.5 leading-tight md:ml-12 shadow-md">
                길고 먼 여정이 있었어요.
              </span>
            </h2>
            
            {/* 서브 텍스트 */}
            <p className="mt-8 text-base md:text-lg text-white max-w-2xl leading-relaxed drop-shadow-md">
              지금까지 나는 '유기견'이라고 불렸지만, 이제부턴 다를 거예요.<br className="hidden md:block" /> 
              당신이 내 이름을 불러주는 이 순간, 지난 괴로움과 아픔은 다 잊었거든요.
            </p>
            
          </div>
        </div>
      </section>

      {/* 3. Adoption List Section */}
      <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto">
        
        {/* 필터 버튼 */}
        <div className="flex justify-center space-x-4 mb-12">
          {['전체', '소형', '중형', '대형'].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                filter === type 
                  ? 'bg-orange-500 text-white shadow-md' 
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-orange-400 hover:text-orange-500'
              }`}
            >
              {type}{type !== '전체' && '견'}
            </button>
          ))}
        </div>

        {/* 강아지 카드 그리드 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDogs.map((dog) => (
            <div key={dog.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group flex flex-col">
              
              {/* 이미지 영역 */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={dog.image} 
                  alt={dog.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* 상태 뱃지 */}
                <div className={`absolute top-4 left-4 px-3 py-1.5 rounded-full text-sm font-bold shadow-sm backdrop-blur-md ${
                  dog.status === '입양 대기중' ? 'bg-white/90 text-green-700' :
                  dog.status === '상담 진행중' ? 'bg-orange-400/90 text-white' : 'bg-gray-800/80 text-white'
                }`}>
                  {dog.status}
                </div>
              </div>

              {/* 정보 영역 */}
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex justify-between items-end mb-4">
                  <h3 className="text-2xl font-bold text-gray-900">{dog.name}</h3>
                  <span className="text-gray-500 text-sm font-medium">{dog.age} · {dog.gender}</span>
                </div>
                
                {/* 견종 & 몸무게 뱃지 */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-orange-50 text-orange-700 border border-orange-100 px-3 py-1 rounded-md text-sm font-medium flex items-center">
                    <span className="mr-1.5">🐾</span> {dog.breed}
                  </span>
                  <span className="bg-blue-50 text-blue-700 border border-blue-100 px-3 py-1 rounded-md text-sm font-medium flex items-center">
                    <span className="mr-1.5">⚖️</span> {dog.weight}
                  </span>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                  {dog.desc}
                </p>

                {/* 버튼 */}
                <button 
                  disabled={dog.status === '입양 완료 🎉'}
                  className={`w-full py-3 rounded-xl font-bold transition-colors ${
                    dog.status === '입양 완료 🎉' 
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-green-700 hover:bg-green-800 text-white shadow-md'
                  }`}
                >
                  {dog.status === '입양 완료 🎉' ? '가족을 만났어요' : '입양 문의하기'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Adoption Process (입양 안내) */}
      <section className="bg-white py-20 border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-12">입양 진행 절차</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="relative">
              <div className="w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
              <h4 className="font-bold text-lg mb-2">입양 신청서 작성</h4>
              <p className="text-gray-500 text-sm">온라인으로 입양 신청서를 꼼꼼히 작성하여 제출합니다.</p>
              <div className="hidden md:block absolute top-8 left-2/3 w-full h-[2px] bg-green-100 -z-10"></div>
            </div>
            <div className="relative">
              <div className="w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
              <h4 className="font-bold text-lg mb-2">전화 및 방문 상담</h4>
              <p className="text-gray-500 text-sm">담당자와 유선 상담 후, 센터(C구역)에 방문하여 교감합니다.</p>
              <div className="hidden md:block absolute top-8 left-2/3 w-full h-[2px] bg-green-100 -z-10"></div>
            </div>
            <div className="relative">
              <div className="w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
              <h4 className="font-bold text-lg mb-2">환경 평가 및 교육</h4>
              <p className="text-gray-500 text-sm">반려견이 지낼 환경을 확인하고 기초 입양 교육을 이수합니다.</p>
              <div className="hidden md:block absolute top-8 left-2/3 w-full h-[2px] bg-green-100 -z-10"></div>
            </div>
            <div className="relative">
              <div className="w-16 h-16 bg-green-700 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg">4</div>
              <h4 className="font-bold text-lg mb-2">가족 맞이</h4>
              <p className="text-gray-500 text-sm">입양 계약서 작성 후, 건강한 모습으로 평생 가족이 됩니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Adoption Benefits (입양 가족 특별 혜택 - 새로 추가된 부분!) */}
      <section className="bg-green-50 py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">핏앤포우즈 입양 가족 특별 혜택</h3>
          <p className="text-gray-600 mb-12 text-lg">아이들과의 새로운 시작을 응원하며 든든한 지원을 약속합니다.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* 혜택 1 */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-green-100 hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-6">
                🏋️‍♂️
              </div>
              <h4 className="text-xl font-bold mb-3 text-gray-900">피트니스 할인</h4>
              <p className="text-gray-600 leading-relaxed text-sm">
                지속적인 건강 관리를 위해 맞춤형 재활 및 모든 피트니스 프로그램의 상시 할인 혜택을 제공합니다.
              </p>
            </div>
            
            {/* 혜택 2 */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-green-100 hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-6">
                🏡
              </div>
              <h4 className="text-xl font-bold mb-3 text-gray-900">가정방문교육 2회 무료</h4>
              <p className="text-gray-600 leading-relaxed text-sm">
                새로운 가정 환경에 완벽하게 적응할 수 있도록 전문 훈련사의 1:1 방문 교육을 2회 무상으로 지원합니다.
              </p>
            </div>

            {/* 혜택 3 */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-green-100 hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-6">
                💳
              </div>
              <h4 className="text-xl font-bold mb-3 text-gray-900">연간 회원권 할인 적용</h4>
              <p className="text-gray-600 leading-relaxed text-sm">
                핏앤포우즈의 모든 시설(A·B·C구역) 자유 이용 및 클래스가 포함된 연간 멤버십을 특별 할인가로 제공합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}