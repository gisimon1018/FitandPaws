import React from 'react';

export default function FitandPawsMain() {
  return (
    <div className="relative h-screen w-full font-sans overflow-hidden bg-black">
      
      { }
      {/* Navbar (상단 네비게이션 바) - absolute로 띄워서 배경 이미지 위에 얹음 */}
      <nav className="absolute top-0 w-full z-50 p-6 md:px-12 flex justify-between items-center text-white bg-gradient-to-b from-black/80 via-black/40 to-transparent">
        {/* 로고 (좌측) */}
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-wider cursor-pointer drop-shadow-lg">
          FitandPaws
        </h1>
        
        {/* 네비게이션 메뉴 (우측) */}
        <div className="hidden md:flex items-center space-x-8">
          {/* 일반 메뉴 */}
          <ul className="flex space-x-8 text-lg font-medium">
            <li className="cursor-pointer hover:text-yellow-300 transition-colors drop-shadow-md">소개</li>
            <li className="cursor-pointer hover:text-yellow-300 transition-colors drop-shadow-md">블로그</li>
            <li className="cursor-pointer hover:text-yellow-300 transition-colors drop-shadow-md">스토리</li>
          </ul>
          
          {/* 구분선 */}
          <div className="w-px h-5 bg-white/40"></div>

          {/* 인증 메뉴: 로그인 & 회원가입 */}
          <div className="flex items-center space-x-4 text-sm font-semibold">
            <button className="cursor-pointer hover:text-yellow-300 transition-colors drop-shadow-md">
              로그인
            </button>
            <button className="cursor-pointer px-5 py-2 bg-white/20 hover:bg-white/30 border border-white/50 rounded-full transition-all backdrop-blur-sm shadow-sm">
              회원가입
            </button>
          </div>
        </div>
      </nav>

      { }
      {/* Main Split Layout (좌우 분할 레이아웃) - 모바일에서는 상하, PC에서는 좌우 분할 */}
      <div className="flex flex-col md:flex-row h-full w-full">
        
        { }
        {/* 왼쪽 영역: 애견 피트니스 */}
        <div className="relative w-full md:w-1/2 h-1/2 md:h-full group overflow-hidden cursor-pointer">
          {/* 배경 이미지 (활동적인 강아지) */}
          <div 
            className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534361960057-19889db9621e?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          ></div>
          {/* 어두운 오버레이 필터 (글씨가 잘 보이게 함) */}
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-500"></div>
          
          {/* 텍스트 및 버튼 컨텐츠 */}
          <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center p-8 z-10 pt-20 md:pt-0">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-lg transform transition-transform group-hover:-translate-y-2 duration-500">
              애견 피트니스
            </h2>
            <p className="text-lg md:text-xl lg:text-2xl mb-8 font-light drop-shadow-md opacity-90">
              반려견의 활기찬 에너지를 위한 맞춤형 훈련
            </p>
            <a href="/fitness">
              <button className="px-8 py-3 bg-white/10 backdrop-blur-md border border-white/50 text-white font-semibold rounded-full hover:bg-white hover:text-black transition-all duration-300">
                프로그램 알아보기
              </button>
            </a>
          </div>
        </div>

        { }
        {/* 오른쪽 영역: 유기견 소개 */}
        <div className="relative w-full md:w-1/2 h-1/2 md:h-full group overflow-hidden cursor-pointer">
          {/* 배경 이미지 (사랑스러운 강아지들) */}
          <div 
            className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          ></div>
          {/* 어두운 오버레이 필터 */}
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-500"></div>
          
          {/* 텍스트 및 버튼 컨텐츠 */}
          <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center p-8 z-10 pt-20 md:pt-0">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-lg transform transition-transform group-hover:-translate-y-2 duration-500">
              새로운 가족 찾기
            </h2>
            <p className="text-lg md:text-xl lg:text-2xl mb-8 font-light drop-shadow-md opacity-90">
              따뜻한 손길을 기다리는 친구들을 만나보세요
            </p>
            <a href="/family">
              <button className="px-8 py-3 bg-white/10 backdrop-blur-md border border-white/50 text-white font-semibold rounded-full hover:bg-white hover:text-black transition-all duration-300">
                아이들 만나러 가기
              </button>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}