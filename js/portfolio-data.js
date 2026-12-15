"use strict";

/**
 Portfolio Data
 -------------------------------------------------------
 포트폴리오 콘텐츠만 관리하는 데이터 파일입니다.
 category 권장값:
 - web       : 웹사이트 / 웹 퍼블리싱
 - uiux      : UI/UX 디자인
 - marketing : SNS / 마케팅 콘텐츠
 - detail    : 쇼핑몰 상세페이지
 - graphic   : 배너 / 포스터 / 그래픽 디자인
  type 권장값:
 - image : 이미지 확대 모달
 - link  : 외부 웹사이트 이동
 */
// AI 영상 제작 작품은 카테고리와 전체 작업에서 함께 보여줍니다.
window.portfolioData = [
    {
        id: "ai-blue-moment-jeju",
        category: "ai-video",
        videoType: "광고 영상",
        title: "릴스 광고영상",
        overview: "제주 월령해변에 해가 지는 시간, 바닷가에서 바라본 블루모먼트와 객실 안에서 바라본 바다를 담은 인스타그램 릴스입니다.",
        role: ["Higgsfield로 영상 생성", "CapCut으로 직접 컷 편집"],
        skills: ["Higgsfield", "CapCut"],
        features: ["18초 분량의 세로형 광고 영상", "해안 전경부터 노을이 비치는 객실, 간판에 불이 켜지는 장면까지 이어지는 구성"],
        process: "해변에서 객실 안으로 시선을 옮긴 뒤, 해가 지면 다시 건물 밖으로 돌아오도록 컷을 연결했습니다. 마지막에는 바닷가 전경 위에 블루모먼트 로고를 보여줬습니다.",
        thumbnail: "./img/ai-video/blue-moment-jeju.webp",
        videoOrientation: "portrait",
        video: "./video/ai-video/blue-moment-jeju.mp4",
        watchPlatform: "Instagram",
        watchUrl: "https://www.instagram.com/reel/Deb96mGBqTY/"
    },
    {
        id: "ai-blue-moment-smooth",
        category: "ai-video",
        videoType: "광고 영상",
        title: "클립 뮤직비디오",
        overview: "객실 창 너머로 펼쳐지는 제주 바다와 노을을 소개하는 블루모먼트의 네이버 클립 광고입니다.",
        role: ["Suno로 배경음악 제작", "CapCut으로 직접 컷 편집"],
        skills: ["Suno", "CapCut"],
        features: ["광고를 위해 직접 만든 배경음악", "배경음악과 영상 컷을 결합한 네이버 클립"],
        process: "Suno에서 만든 음악을 CapCut으로 가져와 영상에 입히고, 장면마다 시작과 끝을 정해 컷을 이어 붙였습니다.",
        thumbnail: "./img/ai-video/blue-moment-smooth.webp",
        alt: "조명이 켜진 블루모먼트 객실의 창을 통해 바라본 바다와 노을",
        watchPlatform: "네이버 클립",
        watchUrl: "https://naver.me/FAAi9siI"
    },
    {
        id: "ai-lion-excavator",
        category: "ai-video",
        videoType: "키즈 애니메이션",
        title: "사자 vs 굴착기",
        overview: "사자와 굴착기의 대결을 담은 어린이용 AI 애니메이션입니다.",
        role: ["대결 구도와 장면 기획", "생성한 영상 컷을 선별하고 편집"],
        skills: ["AI 이미지 생성", "AI 영상 생성", "영상 편집"],
        features: ["사자와 굴착기가 마주하는 장면을 중심으로 펼쳐지는 이야기"],
        process: "장면별로 필요한 동작과 구도를 정하고, 생성한 컷을 이어 대결의 흐름을 구성했습니다.",
        thumbnail: "./img/ai-video/lion-excavator.jpg",
        video: "./video/ai-video/lion-excavator.mp4"
    },
    {
        id: "ai-sesangmansa-nurse",
        category: "ai-video",
        videoType: "웹툰 쇼츠",
        title: "남자간호사",
        overview: "사연을 웹툰 이미지와 음성으로 풀어낸 세로형 쇼츠입니다.",
        role: ["원문을 바탕으로 대본 구성", "AI 음성·웹툰 이미지 제작", "컷과 자막 편집"],
        skills: ["ElevenLabs", "AI 이미지 생성", "세로 영상 편집"],
        features: ["의상과 인물 특징을 유지한 웹툰 장면", "음성에 맞춰 전환되는 자막"],
        process: "장면별로 인물의 외형을 반복해서 지정하고, 내레이션 타이밍에 맞춰 컷과 자막 길이를 조정했습니다.",
        thumbnail: "./img/ai-video/sesangmansa-nurse.jpg",
        videoOrientation: "portrait",
        video: "./video/ai-video/sesangmansa-nurse.mp4"
    },
    {
        id: "ai-bread-errand",
        category: "ai-video",
        videoType: "웹툰 쇼츠",
        title: "아들한테 빵 심부름을 시켰는데",
        overview: "소금빵 열 개를 예약했는데 아들이 건넨 봉투에는 일곱 개뿐이었습니다. 다음 주문 때 빵집 사장님이 전화를 걸어 오면서 사라진 세 개의 행방이 드러납니다.",
        role: ["사연을 쇼츠 대본으로 각색", "AI 음성·웹툰 이미지 제작", "세로 영상과 자막 편집"],
        skills: ["ElevenLabs", "AI 이미지 생성", "세로 영상 편집"],
        features: ["웹툰 이미지 16장으로 구성한 세로 영상", "소금빵 모양을 살린 한 줄 자막"],
        process: "봉투에 빵이 세 개 모자란 장면을 먼저 보여주고, 빵집에서 무슨 일이 있었는지는 사장님의 답변과 함께 공개하도록 편집했습니다.",
        thumbnail: "./img/ai-video/bread-errand.webp",
        videoOrientation: "portrait",
        video: "./video/ai-video/bread-errand.mp4",
        watchUrl: "https://www.youtube.com/shorts/JrnG326-V5k"
    },
    {
        id: "ai-market-prank",
        category: "ai-video",
        videoType: "웹툰 쇼츠",
        title: "여친이 당근하길래 장난쳐봄",
        overview: "여자친구가 당근에 올린 물건을 본 남자친구가 낯선 구매자인 척 가격 흥정을 시작합니다.",
        role: ["채팅 대화를 쇼츠 대본으로 구성", "AI 음성·웹툰 이미지 제작", "세로 영상과 자막 편집"],
        skills: ["ElevenLabs", "AI 이미지 생성", "세로 영상 편집"],
        features: ["서로 다른 두 목소리로 주고받는 대화", "두 사람의 반응을 번갈아 보여주는 웹툰 장면 18컷"],
        process: "남자친구는 파란 소파에, 여자친구는 분홍 방석 옆에 배치했습니다. 메시지가 오갈 때마다 화면을 전환해 장난을 치는 쪽과 받는 쪽의 표정 차이를 살렸습니다.",
        thumbnail: "./img/ai-video/market-prank.webp",
        videoOrientation: "portrait",
        video: "./video/ai-video/market-prank.mp4",
        watchUrl: "https://www.youtube.com/shorts/H3R4WRIN_WA"
    },
    {
        id: "ai-potato-morning",
        category: "ai-video",
        videoType: "클레이풍 애니메이션",
        title: "포테토의 아침",
        overview: "감자 캐릭터 포테토의 아침을 담은 클레이 스톱모션풍 AI 애니메이션입니다.",
        role: ["포테토 캐릭터와 표정 기획", "장면 생성 및 영상 편집"],
        skills: ["캐릭터 시트", "AI 이미지 생성", "AI 영상 생성"],
        features: ["캐릭터 시트와 표정 자료를 활용한 클레이풍 캐릭터 애니메이션"],
        process: "캐릭터 시트에서 정한 외형과 표정을 바탕으로 장면을 만들고, 아침의 흐름에 맞춰 컷을 이어 붙였습니다.",
        thumbnail: "./img/ai-video/potato-morning.jpg",
        video: "./video/ai-video/potato-morning.mp4"
    },
    {
        id: "ai-flying-lizard",
        category: "ai-video",
        videoType: "어린이 동요",
        title: "뿡! 날아라 도마뱀",
        overview: "도마뱀 캐릭터의 움직임을 노래에 맞춰 구성한 어린이 동요 영상입니다.",
        role: ["Suno로 동요 음원 직접 제작", "캐릭터와 장면 기획", "AI 영상 컷 생성 및 편집"],
        skills: ["Suno", "Higgsfield", "AI 이미지·영상 생성", "음악 싱크 편집"],
        features: ["동요의 흐름에 맞춰 이어지는 캐릭터 장면"],
        process: "Suno로 직접 만든 동요에 맞춰 캐릭터 이미지에 움직임을 더하고, 곡의 흐름에 맞춰 컷 순서와 길이를 조정했습니다.",
        thumbnail: "./img/ai-video/flying-lizard.jpg",
        video: "./video/ai-video/flying-lizard.mp4"
    },
    {
        id: 1,
        category: "homepage",
        type: "link",
        title: "(주)CS 회사 홈페이지",
        description: "(주)CS 회사 홈페이지 제작",
        thumbnail: "../img/homepage/cs.jpg",
        image: "",
        url: "http://ucsit.co.kr/",
        year: "",
        client: "(주)CS",
        features: ["홈페이지 전체 페이지 반응형 퍼블리싱"],
        process: null,
        role: [
            "반응형 퍼블리싱"
        ],
        skills: ["HTML", "CSS", "jQuery"],
        alt: "(주)CS 회사 홈페이지 제작 화면",
        featured: false
    },

    {
        id: 2,
        category: "homepage",
        type: "link",
        title: "주식회사 제우스 회사 홈페이지",
        description: "주식회사 제우스 회사 홈페이지 제작",
        overview: "(주)제우스 회사 홈페이지 제작",
        thumbnail: "./img/homepage/jeus.jpg",
        image: "",
        url: "https://www.jeuscorp.com/",
        year: "",
        client: "주식회사 제우스",
        features: ["홈페이지 전체 페이지 반응형 퍼블리싱"],
        process: null,
        role: [
            "반응형 퍼블리싱"
        ],
        skills: ["HTML", "CSS", "jQuery"],
        alt: "주식회사 제우스 회사 홈페이지 제작 화면",
        featured: false
    },

    {
        id: 3,
        category: "homepage",
        type: "link",
        title: "엘에스컴퍼니 회사 홈페이지",
        description: "엘에스컴퍼니 회사 홈페이지 제작",
        overview: "(주)엘에스컴퍼니 회사 홈페이지 제작",
        thumbnail: "./img/homepage/lscompany.jpg",
        image: "",
        url: "https://www.xn--9t4b19cu7p32a.com/",
        year: "",
        client: "엘에스컴퍼니",
        features: ["홈페이지 전체 페이지 반응형 퍼블리싱"],
        process: null,
        role: [
            "홈페이지 디자인 참여",
            "반응형 퍼블리싱"
        ],
        skills: ["HTML", "CSS", "jQuery", "GSAP"],
        alt: "엘에스컴퍼니 회사 홈페이지 제작 화면",
        featured: false
    },

    {
        id: 4,
        category: "homepage",
        type: "link",
        title: "JDC 서브페이지",
        description: "JDC 서브페이지 유지보수",
        thumbnail: "./img/homepage/jdc.jpg",
        image: "",
        url: "https://www.jdcenter.com/main.cs",
        year: "",
        client: "JDC",
        features: ["게시글 등록 및 수정", "배너 변경", "메인 히어로 이미지 제작 및 변경", "홈페이지 내 콘텐츠 변경 및 제작"],
        process: null,
        role: [
            "서브페이지 디자인 수정",
            "서브페이지 퍼블리싱"
        ],
        skills: ["HTML", "CSS", "jQuery"],
        alt: "JDC 서브페이지 유지보수 화면",
        featured: false
    },

    {
        id: 5,
        category: "homepage",
        type: "link",
        title: "제주마등록관리 정보시스템",
        description: "제주마등록관리 정보시스템 홈페이지 제작",
        thumbnail: "./img/homepage/jejuma.jpg",
        image: "",
        url: "https://jejuhorse.jeju.go.kr/",
        features: ["전체 페이지 퍼블리싱"],
        process: null,
        year: "",
        client: "",
        role: [
            "퍼블리싱"
        ],
        skills: ["HTML", "CSS", "jQuery"],
        alt: "제주마등록관리 정보시스템 홈페이지 제작 화면",
        featured: false
    },

    {
        id: 6,
        category: "homepage",
        type: "link",
        title: "차고지 증명제 홈페이지",
        description: "차고지 증명제 홈페이지 제작",
        overview: "차고지 증명제 홈페이지 유지보수",
        thumbnail: "./img/homepage/chagoji.jpg",
        image: "",
        url: "https://parking.jeju.go.kr/online/proof.cs",
        features: ["게시글 등록 및 수정", "배너 변경", "메인 히어로 이미지 제작 및 변경", "홈페이지 내 콘텐츠 변경 및 제작"],
        process: null,
        year: "",
        client: "",
        role: [
            "서브페이지 디자인 수정",
            "서브페이지 퍼블리싱"
        ],
        skills: ["HTML", "CSS", "jQuery"],
        alt: "차고지 증명제 홈페이지 제작 화면",
        featured: false
    },

    {
        id: 7,
        category: "homepage",
        type: "link",
        title: "미어캅 홈페이지",
        description: "미어캅 홈페이지 제작",
        thumbnail: "./img/homepage/meercop.jpg",
        image: "",
        url: "https://www.meercop.com/",
        year: "",
        client: "미어캅",
        features: ["홈페이지 전체 페이지 반응형 퍼블리싱"],
        process: null,
        role: [
            "반응형 퍼블리싱"
        ],
        skills: ["HTML", "CSS", "jQuery"],
        alt: "미어캅 홈페이지 제작 화면",
        featured: false
    },

    {
        id: 8,
        category: "detail",
        type: "image",
        title: "가을동화감귤밭",
        description: "가을동화감귤밭 상세페이지 디자인",
        thumbnail: "./img/detail/가을동화감귤밭_배너.jpg",
        image: "./img/detail/가을동화감귤밭.jpg",
        url: "",
        year: "",
        client: "가을동화감귤밭",
        role: [
            "상세페이지 디자인"
        ],
        skills: [],
        alt: "가을동화감귤밭 상세페이지 디자인",
        featured: false
    },

    {
        id: 9,
        category: "detail",
        type: "image",
        title: "더카트인통영",
        description: "더카트인통영 상세페이지 디자인",
        thumbnail: "./img/detail/더카트인통영_배너.jpg",
        image: "./img/detail/더카트인통영.jpg",
        url: "",
        year: "",
        client: "더카트인통영",
        role: [
            "상세페이지 디자인"
        ],
        skills: [],
        alt: "더카트인통영 상세페이지 디자인",
        featured: false
    },

    {
        id: 10,
        category: "detail",
        type: "image",
        title: "레전드히어로즈",
        description: "레전드히어로즈 상세페이지 디자인",
        thumbnail: "./img/detail/레전드히어로즈_배너.jpg",
        image: "./img/detail/레전드히어로즈.jpg",
        url: "",
        year: "",
        client: "레전드히어로즈",
        role: [
            "상세페이지 디자인"
        ],
        skills: [],
        alt: "레전드히어로즈 상세페이지 디자인",
        featured: false
    },

    {
        id: 11,
        category: "detail",
        type: "image",
        title: "매미보트투어",
        description: "매미보트투어 상세페이지 디자인",
        thumbnail: "./img/detail/매미보트투어_배너.jpg",
        image: "./img/detail/매미보트투어.jpg",
        url: "",
        year: "",
        client: "매미보트투어",
        role: [
            "상세페이지 디자인"
        ],
        skills: [],
        alt: "매미보트투어 상세페이지 디자인",
        featured: false
    },

    {
        id: 12,
        category: "detail",
        type: "image",
        title: "붕어섬생태공원",
        description: "붕어섬생태공원 상세페이지 디자인",
        thumbnail: "./img/detail/붕어섬생태공원_배너.jpg",
        image: "./img/detail/붕어섬생태공원.jpg",
        url: "",
        year: "",
        client: "붕어섬생태공원",
        role: [
            "상세페이지 디자인"
        ],
        skills: [],
        alt: "붕어섬생태공원 상세페이지 디자인",
        featured: false
    },

    {
        id: 13,
        category: "detail",
        type: "image",
        title: "산양큰엉곶",
        description: "산양큰엉곶 상세페이지 디자인",
        thumbnail: "./img/detail/산양큰엉곶_배너.jpg",
        image: "./img/detail/산양큰엉곶.jpg",
        url: "",
        year: "",
        client: "산양큰엉곶",
        role: [
            "상세페이지 디자인"
        ],
        skills: [],
        alt: "산양큰엉곶 상세페이지 디자인",
        featured: false
    },

    {
        id: 14,
        category: "detail",
        type: "image",
        title: "석예원본초족욕",
        description: "석예원본초족욕 상세페이지 디자인",
        thumbnail: "./img/detail/석예원본초족욕_배너.jpg",
        image: "./img/detail/석예원본초족욕.jpg",
        url: "",
        year: "",
        client: "석예원본초족욕",
        role: [
            "상세페이지 디자인"
        ],
        skills: [],
        alt: "석예원본초족욕 상세페이지 디자인",
        featured: false
    },

    {
        id: 15,
        category: "detail",
        type: "image",
        title: "스카이라인루지통영",
        description: "스카이라인루지통영 상세페이지 디자인",
        thumbnail: "./img/detail/스카이라인루지통영_배너.jpg",
        image: "./img/detail/스카이라인루지통영.jpg",
        url: "",
        year: "",
        client: "스카이라인루지통영",
        role: [
            "상세페이지 디자인"
        ],
        skills: [],
        alt: "스카이라인루지통영 상세페이지 디자인",
        featured: false
    },

    {
        id: 16,
        category: "detail",
        type: "image",
        title: "오창온천로하스파",
        description: "오창온천로하스파 상세페이지 디자인",
        thumbnail: "./img/detail/오창온천로하스파_배너.jpg",
        image: "./img/detail/오창온천로하스파.jpg",
        url: "",
        year: "",
        client: "오창온천로하스파",
        role: [
            "상세페이지 디자인"
        ],
        skills: [],
        alt: "오창온천로하스파 상세페이지 디자인",
        featured: false
    },

    {
        id: 17,
        category: "detail",
        type: "image",
        title: "우도유람선",
        description: "우도유람선 상세페이지 디자인",
        thumbnail: "./img/detail/우도유람선_배너.jpg",
        image: "./img/detail/우도유람선.jpg",
        url: "",
        year: "",
        client: "우도유람선",
        role: [
            "상세페이지 디자인"
        ],
        skills: [],
        alt: "우도유람선 상세페이지 디자인",
        featured: false
    },

    {
        id: 18,
        category: "detail",
        type: "image",
        title: "이스케이프탑",
        description: "이스케이프탑 상세페이지 디자인",
        thumbnail: "./img/detail/이스케이프탑_배너.jpg",
        image: "./img/detail/이스케이프탑.jpg",
        url: "",
        year: "",
        client: "이스케이프탑",
        role: [
            "상세페이지 디자인"
        ],
        skills: [],
        alt: "이스케이프탑 상세페이지 디자인",
        featured: false
    },

    {
        id: 19,
        category: "detail",
        type: "image",
        title: "일타스키렌탈샵",
        description: "일타스키렌탈샵 상세페이지 디자인",
        thumbnail: "./img/detail/일타스키렌탈샵_배너.jpg",
        image: "./img/detail/일타스키렌탈샵.jpg",
        url: "",
        year: "",
        client: "일타스키렌탈샵",
        role: [
            "상세페이지 디자인"
        ],
        skills: [],
        alt: "일타스키렌탈샵 상세페이지 디자인",
        featured: false
    },

    {
        id: 20,
        category: "detail",
        type: "image",
        title: "쿵스롤러장",
        description: "쿵스롤러장 상세페이지 디자인",
        thumbnail: "./img/detail/쿵스롤러장_배너.jpg",
        image: "./img/detail/쿵스롤러장.jpg",
        url: "",
        year: "",
        client: "쿵스롤러장",
        role: [
            "상세페이지 디자인"
        ],
        skills: [],
        alt: "쿵스롤러장 상세페이지 디자인",
        featured: false
    },

    {
        id: 21,
        category: "detail",
        type: "image",
        title: "팔공별빛랜드",
        description: "팔공별빛랜드 상세페이지 디자인",
        thumbnail: "./img/detail/팔공별빛랜드_배너.jpg",
        image: "./img/detail/팔공별빛랜드.jpg",
        url: "",
        year: "",
        client: "팔공별빛랜드",
        role: [
            "상세페이지 디자인"
        ],
        skills: [],
        alt: "팔공별빛랜드 상세페이지 디자인",
        featured: false
    },

    {
        id: 22,
        category: "detail",
        type: "image",
        title: "하이스키렌탈샵",
        description: "하이스키렌탈샵 상세페이지 디자인",
        thumbnail: "./img/detail/하이스키렌탈샵_배너.jpg",
        image: "./img/detail/하이스키렌탈샵.jpg",
        url: "",
        year: "",
        client: "하이스키렌탈샵",
        role: [
            "상세페이지 디자인"
        ],
        skills: [],
        alt: "하이스키렌탈샵 상세페이지 디자인",
        featured: false
    },

    {
        id: 23,
        category: "detail",
        type: "image",
        title: "홍천 VIP 렌탈샵",
        description: "홍천 VIP 렌탈샵 상세페이지 디자인",
        thumbnail: "./img/detail/홍천VIP렌탈샵_배너.jpg",
        image: "./img/detail/홍천VIP렌탈샵.jpg",
        url: "",
        year: "",
        client: "홍천 VIP 렌탈샵",
        role: [
            "상세페이지 디자인"
        ],
        skills: [],
        alt: "홍천 VIP 렌탈샵 상세페이지 디자인",
        featured: false
    },

    {
        id: 24,
        category: "etc",
        type: "image",
        title: "세계자동차&피아노박물관 관악제",
        description: "세계자동차&피아노박물관 관악제 홍보 디자인",
        thumbnail: "./img/etc/세계자동차&피아노박물관관악제.jpg",
        image: "./img/etc/세계자동차&피아노박물관관악제.jpg",
        url: "",
        year: "",
        client: "세계자동차&피아노박물관",
        role: [
            "홍보 콘텐츠 디자인"
        ],
        skills: [],
        alt: "세계자동차&피아노박물관 관악제 홍보 디자인",
        featured: false
    },

    {
        id: 25,
        category: "etc",
        type: "image",
        title: "경북투어패스 추석맞이 이벤트",
        description: "경북투어패스 추석맞이 이벤트 디자인",
        thumbnail: "./img/etc/경북투어패스추석맞이이벤트.jpg",
        image: "./img/etc/경북투어패스추석맞이이벤트.jpg",
        url: "",
        year: "",
        client: "경북투어패스",
        role: [
            "이벤트 콘텐츠 디자인"
        ],
        skills: [],
        alt: "경북투어패스 추석맞이 이벤트 디자인",
        featured: false
    },

    {
        id: 26,
        category: "etc",
        type: "image",
        title: "경북투어패스 모바일 배너",
        description: "경북투어패스 모바일 배너 디자인",
        thumbnail: "./img/etc/경북투어패스모바일배너.jpg",
        image: "./img/etc/경북투어패스모바일배너.jpg",
        url: "",
        year: "",
        client: "경북투어패스",
        role: [
            "모바일 배너 디자인"
        ],
        skills: [],
        alt: "경북투어패스 모바일 배너 디자인",
        featured: false
    },

    {
        id: 27,
        category: "etc",
        type: "image",
        title: "경북투어패스 가맹점 모집",
        description: "경북투어패스 가맹점 모집 배너 디자인",
        thumbnail: "./img/etc/경북투어패스가맹점모집_배너.jpg",
        image: "./img/etc/경북투어패스가맹점모집.jpg",
        url: "",
        year: "",
        client: "경북투어패스",
        role: [
            "배너 디자인"
        ],
        skills: [],
        alt: "경북투어패스 가맹점 모집 배너 디자인",
        featured: false
    },

    {
        id: 48,
        category: "uiux",
        type: "image",
        title: "원시라이브(WONSI LIVE) 라이브 커머스 UI/UX 목업",
        cardTitle: "원시라이브 · 라이브 커머스 목업",
        skills: ["Figma"],
        overview: "제주 감귤을 소개하는 방송을 보면서 채팅에 참여하고 상품을 고를 수 있도록 설계한 라이브 커머스 웹 시안입니다.",
        role: ["라이브 방송 시청부터 상품 구매까지의 흐름 설계", "방송 화면, 상품 목록, 체험단 후기의 웹 UI 디자인"],
        features: [
            "진행자와 상품이 잘 보이도록 화면 중앙을 비우고, 왼쪽에 채팅을, 오른쪽에 구매 패널을 배치했습니다.",
            "옵션과 수량을 선택한 뒤 바로 구매할 수 있도록 구매 버튼을 밝은 연두색으로 강조하고, 장바구니 버튼은 윤곽선으로 구분했습니다.",
            "방송 아래에는 할인율과 가격을 비교할 수 있는 상품 카드를 나란히 놓고, 사진과 별점이 담긴 체험단 후기를 이어서 배치했습니다."
        ],
        thumbnail: "./img/uiux/wonsi-live.webp",
        image: "./img/uiux/wonsi-live.webp",
        alt: "태블릿에 띄운 원시라이브 디자인 목업. 제주 감귤 방송 양옆에 채팅과 구매 패널이 보입니다.",
        screenshots: [{
            src: "./img/uiux/wonsi-live-original.jpg",
            alt: "라이브 방송, 방송 상품 목록, 체험단 사진 후기를 담은 원시라이브 전체 웹 시안"
        }]
    },

    {
        id: 28,
        category: "uiux",
        type: "image",
        title: "배송 서비스 앱",
        description: "배송 서비스 모바일 앱 UI/UX 디자인",
        overview: "육지에서 제주로 화물을 보내고, 골프장이나 호텔로 짐을 바로 배송할 수 있도록 구성한 배송 서비스 앱입니다.",
        features: ["편도·왕복 및 배송지 3개 이상 여부 선택", "출발지·목적지 지정", "배송기사와의 소통", "골프장 추천", "배송 현황 바로 확인"],
        process: "서비스 기획이 마련되지 않은 상태에서 배송 프로세스와 골프장 연계 방식을 정리해야 했습니다. 서비스 프로세스 구축과 기획을 전담하고, 이를 화면·기능 설계와 UI/UX 디자인으로 구체화했습니다.",
        thumbnail: "./img/uiux/delivery-thumbnail.jpg",
        image: "./img/uiux/delivery.jpg",
        url: "",
        year: "",
        client: "",
        role: [
            "서비스 기획",
            "화면 설계",
            "기능 설계",
            "UI/UX 디자인"
        ],
        skills: ["Figma"],
        alt: "배송 서비스 모바일 앱 UI UX 디자인",
        featured: false
    },

    {
        id: 29,
        category: "uiux",
        type: "image",
        title: "게임 커뮤니티 웹",
        description: "게임 커뮤니티 웹 UI/UX 디자인",
        overview: "리그 오브 레전드 대회 라이브 스트리밍 커뮤니티입니다. 경기 시청과 함께 출전 챔피언의 빌드, 승률과 예측에 참고할 수 있는 경기 데이터를 수치로 확인할 수 있도록 구성한 솔루션입니다.",
        features: ["대회 라이브 스트리밍 시청 화면", "출전 챔피언의 빌드 확인 화면", "승률과 경기 예측에 참고할 수 있는 수치 데이터 표시"],
        process: null,
        thumbnail: "./img/uiux/esports-thumbnail.jpg",
        image: "./img/uiux/esports.jpg",
        url: "",
        year: "",
        client: "",
        role: [
            "서비스 기획",
            "화면 설계",
            "기능 설계",
            "UI/UX 디자인"
        ],
        skills: ["Figma"],
        alt: "게임 커뮤니티 웹 UI UX 디자인",
        featured: false
    },

    {
        id: 30,
        category: "uiux",
        type: "image",
        title: "공동구매 매칭 플랫폼",
        description: "공동구매 매칭 플랫폼 UI/UX 디자인",
        thumbnail: "./img/uiux/sellerconnect-thumbnail.jpg",
        image: "./img/uiux/sellerconnect.jpg",
        url: "",
        year: "",
        client: "",
        role: [
            "UI/UX 디자인"
        ],
        skills: [],
        alt: "공동구매 매칭 플랫폼 UI UX 디자인",
        featured: false
    },

    {
        id: 31,
        category: "uiux",
        type: "image",
        title: "배달 플랫폼 관리 솔루션 앱",
        description: "배달 플랫폼 관리 솔루션 모바일 앱 UI/UX 디자인",
        overview: "배달앱을 사용하는 소상공인을 위한 통합 관리 솔루션입니다. 쿠팡이츠·배달의민족 등 여러 배달 플랫폼의 관리자 업무를 한곳에서 처리하고, 메뉴 추가·변경, 가격 변경과 물품 구매까지 할 수 있도록 구성한 서비스입니다.",
        features: ["전체 화면의 기능 추가에 따른 UI/UX 디자인과 디자인 리뉴얼", "배달 플랫폼 통합 관리 화면", "메뉴 추가·변경 및 가격 변경 화면", "물품 구매 화면"],
        process: null,
        thumbnail: "./img/uiux/shop-thumbnail.jpg",
        image: "./img/uiux/shop.jpg",
        url: "",
        year: "",
        client: "",
        role: [
            "기존 서비스의 기능 추가에 따른 UI/UX 디자인",
            "기존 화면 디자인 리뉴얼"
        ],
        skills: ["Figma"],
        alt: "배달 플랫폼 관리 솔루션 모바일 앱 UI UX 디자인",
        featured: false
    },

	{
        id: 32,
        category: "detail",
        type: "image",
        title: "신혼,입주가구 3종세트",
        description: "신혼,입주가구 3종패키지 상세페이지 디자인",
        thumbnail: "./img/detail/3종세트_배너.jpg",
        image: "./img/detail/3종세트.jpg",
        url: "",
        year: "",
        client: "가구점",
        role: [
            "상세페이지 디자인"
        ],
        skills: [],
        alt: "가구 3종세트 상세페이지 디자인",
        featured: false
    },


	{
        id: 33,
        category: "detail",
        type: "image",
        title: "패브릭 침대 상세페이지",
        description: "패브릭 원목침대 상세페이지 디자인",
        thumbnail: "./img/detail/패브릭B원목침대_배너.jpg",
        image: "./img/detail/패브릭B원목침대.jpg",
        url: "",
        year: "",
        client: "가구점",
        role: [
            "상세페이지 디자인"
        ],
        skills: [],
        alt: "가구 패브릭B원목침대 상세페이지 디자인",
        featured: false
    },

	{
        id: 34,
        category: "etc",
        type: "image",
        title: "신상 소파 소개",
        description: "신상아쿠아릭소파 홍보용 인스타 게시글 디자인",
        thumbnail: "./img/etc/신상아쿠아릭소파_배너.jpg",
        image: "./img/etc/신상아쿠아릭소파.jpg",
        url: "",
        year: "",
        client: "가구점",
        role: [
            "인스타 게시글 디자인"
        ],
        skills: [],
        alt: "신상아쿠아릭소파 인스타 게시글 디자인",
        featured: false
    },
	
	{
        id: 35,
        category: "etc",
        type: "image",
        title: "배송 후기 홍보",
        description: "실제 가구 모습 및 배송 후기 홍보용 인스타 게시글 디자인",
        thumbnail: "./img/etc/오늘의공간_배너.jpg",
        image: "./img/etc/오늘의공간.jpg",
        url: "",
        year: "",
        client: "가구점",
        role: [
            "인스타 게시글 디자인"
        ],
        skills: [],
        alt: "배송후기 인스타 게시글 디자인",
        featured: false
    },
	
	{
        id: 36,
        category: "etc",
        type: "image",
        title: "패키지특가 홍보",
        description: "패키지특가 홍보용 인스타 게시글 디자인",
        thumbnail: "./img/etc/패키지특가_배너.jpg",
        image: "./img/etc/패키지특가.jpg",
        url: "",
        year: "",
        client: "가구점",
        role: [
            "인스타 게시글 디자인"
        ],
        skills: [],
        alt: "패키지특가 인스타 게시글 디자인",
        featured: false
    },
	
	{
        id: 37,
        category: "etc",
        type: "image",
        title: "휴양지 대신 호텔침대",
        description: "호텔침대 구매전환 및 홍보용 인스타 게시글 디자인",
        thumbnail: "./img/etc/휴양지대신호텔침대_배너.jpg",
        image: "./img/etc/휴양지대신호텔침대.jpg",
        url: "",
        year: "",
        client: "가구점",
        role: [
            "인스타 게시글 디자인"
        ],
        skills: [],
        alt: "휴양지대신호텔침대 인스타 게시글 디자인",
        featured: false
    },
	
	{
        id: 38,
        category: "etc",
        type: "image",
        title: "다이닝 컬렉션 · 인스타 스토리",
        description: "신규 상품 홍보용 인스타 스토리 디자인",
        thumbnail: "./img/etc/260629_스토리.jpg",
        image: "./img/etc/260629_스토리.jpg",
        url: "",
        year: "",
        client: "가구점",
        role: [
            "인스타 스토리 디자인"
        ],
        skills: [],
        alt: "다이닝 컬렉션 홍보용 인스타 스토리",
        featured: false
    },
	
	{
        id: 39,
        category: "etc",
        type: "image",
        title: "더블 침대 · 인스타 스토리",
        description: "신규 상품 홍보용 인스타 스토리 디자인",
        thumbnail: "./img/etc/260703_스토리.jpg",
        image: "./img/etc/260703_스토리.jpg",
        url: "",
        year: "",
        client: "가구점",
        role: [
            "인스타 스토리 디자인"
        ],
        skills: [],
        alt: "더블 침대 홍보용 인스타 스토리",
        featured: false
    },
	
	{
        id: 40,
        category: "etc",
        type: "image",
        title: "부모님을 위한 소파 · 인스타 스토리",
        description: "상품 홍보용 인스타 스토리 디자인",
        thumbnail: "./img/etc/260704_스토리.jpg",
        image: "./img/etc/260704_스토리.jpg",
        url: "",
        year: "",
        client: "가구점",
        role: [
            "인스타 스토리 디자인"
        ],
        skills: [],
        alt: "부모님을 위한 소파 홍보용 인스타 스토리",
        featured: false
    },
	
	{
        id: 41,
        category: "etc",
        type: "image",
        title: "가구 배송 서비스 · 인스타 스토리",
        description: "매장 홍보용 인스타 스토리 디자인",
        thumbnail: "./img/etc/260711_스토리.jpg",
        image: "./img/etc/260711_스토리.jpg",
        url: "",
        year: "",
        client: "가구점",
        role: [
            "인스타 스토리 디자인"
        ],
        skills: [],
        alt: "가구 배송 서비스 홍보용 인스타 스토리",
        featured: false
    },
	
	{
        id: 42,
        category: "etc",
        type: "image",
        title: "가구 특가 안내 · 인스타 스토리",
        description: "매장 할인 홍보용 인스타 스토리 디자인",
        thumbnail: "./img/etc/260628_스토리.jpg",
        image: "./img/etc/260628_스토리.jpg",
        url: "",
        year: "",
        client: "가구점",
        role: [
            "인스타 스토리 디자인"
        ],
        skills: [],
        alt: "가구 특가 안내 홍보용 인스타 스토리",
        featured: false
    },
	
	{
        id: 43,
        category: "etc",
        type: "image",
        title: "공간 설계 상담 · 인스타 스토리",
        description: "매장 홍보용 인스타 스토리 디자인",
        thumbnail: "./img/etc/260715_스토리.jpg",
        image: "./img/etc/260715_스토리.jpg",
        url: "",
        year: "",
        client: "가구점",
        role: [
            "인스타 스토리 디자인"
        ],
        skills: [],
        alt: "공간 설계 상담 홍보용 인스타 스토리",
        featured: false
    },
];

// Shared project records: the same project appears in development and design filters.
const groupBuying = window.portfolioData.find((item) => item.id === 30);
Object.assign(groupBuying, {
    categories: ['frontend', 'uiux'], featured: true,
    cardTitle: '공동구매 플랫폼',
    cardSummary: '서비스 제안부터 UI 설계, 브랜드·인플루언서·관리자 화면 구현까지 맡았습니다.',
    cardSkills: ['Vue 3', 'Vuex', 'Tailwind CSS', 'Figma'],
    alt: '셀러커넥트의 상품 목록과 상세, 마이페이지, 공동구매 신청 화면',
    title: '공동구매 플랫폼 UI 설계 및 프론트엔드 구현',
    description: '공동구매 플랫폼 UI 설계 및 프론트엔드 구현',
    overview: '브랜드와 인플루언서를 연결하는 공동구매 플랫폼입니다. 브랜드는 자사 제품과 인플루언서의 매칭을 요청하고, 판매로 발생한 주문의 배송과 CS를 담당합니다. 인플루언서는 제안된 제품 중 판매할 제품을 선택해 판매를 요청하고, 수락 후 판매 활동에 따른 수수료를 정산받습니다. 마스터 관리자는 별도 관리자 사이트에서 전체 흐름을 관리합니다.',
    role: ['서비스 역제안 및 제안서 작성', '서비스 기획·화면 설계·기능 설계', 'UI/UX 및 추가 UI 컴포넌트 디자인 전담', 'LLM을 활용한 Vue.js 기반 프론트엔드 전반 구현 및 백엔드 개발자와 협업'],
    skills: ['Vue 3', 'JavaScript', 'Vue Router', 'Vuex', 'Axios', 'SCSS', 'Tailwind CSS', 'Vite', 'Figma', 'Photoshop'],
    features: ['브랜드·인플루언서 두 회원 유형의 회원가입·로그인 화면', '상품 검색·목록·상세 화면', '브랜드의 제품·인플루언서 매칭 요청 화면', '인플루언서의 광고제품 선택·판매 요청 및 공동구매 신청 화면', '주문·판매 수수료 정산 관리 화면', '회원 유형별 업무와 매칭·판매·주문·정산 흐름을 관리하는 마스터 관리자 사이트 구현', '계정 관리, 문의·공지사항 화면', '버튼·입력창·모달·상품 카드 등 공통 UI 컴포넌트', 'Vue Router 기반 페이지 이동과 일부 경로 접근 제어', 'Vuex 기반 데이터 관리', 'SCSS·Tailwind CSS를 활용한 스타일과 반응형 구성'],
    process: '클라이언트에게 서비스를 역제안하는 프로젝트로, 제안서 작성부터 화면 설계와 기능 설계까지 혼자 담당했습니다. 개발 과정에서 추가로 필요한 UI 컴포넌트 디자인도 전담했습니다. 백엔드 개발자와 협업하며 LLM을 활용한 바이브 코딩으로 프론트엔드를 구현했습니다. 실제 테스트 데이터가 준비되기 전에는 임시 JSON 데이터를 만들어 데이터 표시와 UI 동작을 확인했습니다.',
    verification: '모든 기능의 서버 연동, 실제 운영, 테스트 완료 여부는 확인되지 않았습니다.',
    imageCaption: '공동구매 플랫폼 SELLERCONNECT의 기존 UI 디자인 자료입니다. 상품 목록·상세, 마이페이지, 공동구매 신청 화면을 보여줍니다.'
});
window.portfolioData.unshift(groupBuying);
window.portfolioData = window.portfolioData.filter((item, index, items) => items.findIndex((other) => other.id === item.id) === index);
window.portfolioData.splice(1, 0, {
    id: 44,
    cardTitle: 'ORBIT · 가상화폐 모의투자',
    cardSkills: ['JavaScript', 'Canvas', 'REST API'],
    category: 'frontend',
    categories: ['frontend', 'uiux'],
    title: 'ORBIT · 가상화폐 거래 시뮬레이션',
    description: '현물 거래 화면 설계와 가상 자산을 활용한 모의 주문 구현',
    overview: '비트코인과 이더리움 등 13개 종목의 시세를 살펴보고, 가상 자산으로 매수와 매도를 연습하는 웹서비스입니다. 회원가입이나 입금 없이 바로 시작할 수 있습니다.',
    role: ['기존 프로젝트의 Vue.js 기반 거래 화면 구현', '포트폴리오용 ORBIT 데모 디자인과 반응형 화면 개발', '공개 시세 조회, 차트 렌더링과 모의 주문 처리 구현'],
    skills: ['JavaScript', 'HTML', 'CSS', 'Canvas API', 'Binance Market Data API', 'localStorage'],
    features: [
        '1분부터 1일까지 차트 주기를 바꾸고 이동평균선, 거래량, 가격대별 누적 주문량을 확인할 수 있습니다.',
        '호가를 선택하면 지정가 주문창에 가격이 입력됩니다. 수량이나 총액을 직접 입력하거나 보유 잔고의 비율을 선택할 수 있습니다.',
        '지정가 주문이 미체결 상태일 때는 필요한 잔고를 따로 확보하고, 주문을 취소하면 즉시 돌려줍니다.',
        '모바일에서는 차트, 호가, 체결, 주문을 탭으로 나누고 매수와 매도 버튼을 화면 아래에 고정했습니다.'
    ],
    process: '기존에는 백엔드 개발자가 외부 시세 API를 연결하고 저는 Vue.js와 Chart.js, Tailwind CSS로 거래 화면을 구현했습니다. 공개 데모는 브라우저에서 바이낸스의 공개 시세를 직접 조회하도록 새로 만들었습니다. 연결이 끊기면 예시 시세로 전환하며, 두 시세의 잔고와 주문 기록은 따로 보관합니다.',
    verification: '실제 거래소에 주문을 전송하지 않는 모의투자 데모입니다. 이미지는 예시 시세로 촬영했습니다.',
    thumbnail: './img/frontend/orbit-desktop.webp',
    image: './img/frontend/orbit-desktop.webp',
    alt: 'ORBIT의 비트코인 호가창, 15분 캔들 차트, 종목별 시세와 지정가 주문창',
    screenshots: [
        { src: './img/frontend/orbit-mobile.webp', alt: '모바일에서 확인하는 ORBIT 비트코인 차트, 호가창과 지정가 매수 화면' }
    ],
    url: 'https://wonpro.github.io/orbit/',
    featured: true
});
window.portfolioData.splice(1, 0,
    {
        id: 45,
        cardTitle: '클린온 청소서비스',
        cardSkills: ['HTML', 'jQuery', 'Google Forms'],
        category: 'frontend',
        categories: ['frontend', 'uiux', 'homepage'],
        title: '클린온 청소서비스 웹사이트 UI 설계 및 프론트엔드 구현',
        description: '클린온 청소서비스 웹사이트 UI 설계 및 프론트엔드 구현',
        overview: '청소가 필요한 누구나 서비스를 살펴보고 예약·상담을 신청할 수 있는 클린온(CLEAN ON) 청소서비스 웹사이트입니다.',
        role: ['화면 설계', '기능 설계', 'UI 디자인', '반응형 퍼블리싱을 포함한 웹 개발 전반 수행'],
        skills: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'AOS', 'Google Forms'],
        features: ['브랜드 메인 화면과 서비스 소개 섹션', 'AOS 기반 스크롤 등장 효과', 'Google Forms를 iframe으로 삽입한 예약·상담 신청 화면'],
        process: '서버 운영에 익숙하지 않은 클라이언트도 신청 내용을 쉽게 확인하고 관리할 수 있도록 운영 흐름을 기획했습니다. Google Forms로 청소 신청을 받고 Gmail로 예약 알림을 확인하며, Google 스프레드시트에서 고객별 의뢰 내용과 처리 결과를 데이터로 관리할 수 있도록 구현했습니다.',
        verification: '첨부 소스에서 확인한 화면과 동작을 설명합니다. 신청은 외부 Google Forms 삽입 방식이며, 별도 예약 서버·관리자 시스템 구현이나 실제 접수 완료를 주장하지 않습니다. Slick 파일은 포함되어 있지만 실행 초기화가 확인되지 않아 구현 기술에서 제외했습니다.',
        thumbnail: './img/frontend/cleanon-desktop.jpg',
        image: './img/frontend/cleanon-desktop.jpg',
        screenshots: [{ src: './img/frontend/cleanon-google-form.jpg', alt: '클린온 Google Forms 예약·상담 신청 화면의 신청자 성함, 연락처, 주소, 청소 요청일 및 서비스 선택 항목' }],
        imageCaption: '제공된 allclean 소스를 로컬 브라우저에서 실행해 캡처한 실제 메인 화면입니다.',
        alt: '클린온 청소서비스 사이트의 브랜드 소개와 예약하기 버튼이 있는 메인 화면',
        url: ''
    },
    {
        id: 46,
        cardTitle: '먹깨비 신문고',
        cardSkills: ['Vue 3', 'Vuex 4', 'Tailwind CSS'],
        category: 'frontend',
        categories: ['frontend', 'uiux'],
        title: '먹깨비 신문고 · 제주 라이더 민원 게시판',
        description: '라이더 민원 접수와 운영팀 답변 화면 리디자인 및 프론트엔드 구현',
        overview: '제주에서 활동하는 먹깨비 라이더가 배차, 정산, 앱 이용 중 겪은 불편을 접수하고 운영팀의 답변을 확인하는 반응형 게시판입니다.',
        role: ['민원 목록·작성·답변 화면 리디자인', '제주 라이더 일러스트 제작', '라이더와 운영팀의 역할에 따른 화면 및 기능 구현'],
        skills: ['Vue 3', 'JavaScript', 'Vue Router 4', 'Vuex 4', 'Tailwind CSS', 'Vue CLI'],
        features: [
            '답변 대기와 완료 건수를 한눈에 보고, 여섯 가지 민원 유형과 제목으로 원하는 글을 찾을 수 있습니다.',
            '모바일에서는 표를 카드 목록으로 바꿔 긴 제목과 처리 상태를 가로 스크롤 없이 읽을 수 있습니다.',
            '작성자 이름은 일부만 표시하고, 본문과 답변은 작성자와 운영팀 화면에서만 보여줍니다.',
            '운영팀이 답변을 등록하면 해당 민원의 상태와 목록의 답변 건수가 함께 바뀝니다.'
        ],
        process: '여러 민원을 연달아 확인할 때마다 검색 조건을 다시 입력해야 했습니다. Vue Router로 검색어와 필터, 페이지 번호를 유지해 상세 화면에서 돌아오면 보던 목록이 그대로 표시됩니다. 예시 민원 28건으로 라이더의 접수부터 운영팀의 답변까지 테스트했습니다.',
        verification: '브라우저에서 예시 데이터로 동작하는 데모입니다. 서버로 민원을 전송하지 않으며 새로고침하면 입력한 내용이 초기화됩니다.',
        thumbnail: './img/frontend/mukkebi-desktop.jpg?v=2',
        image: './img/frontend/mukkebi-desktop.jpg?v=2',
        imageCaption: '제주 라이더의 예시 민원을 담은 먹깨비 신문고 게시판입니다.',
        alt: '제주 해안과 배달 라이더 일러스트 아래에 민원 유형, 제목, 답변 상태를 정리한 먹깨비 신문고 게시판',
        screenshots: [
            { src: './img/frontend/mukkebi-reply.webp', alt: '화면이 꺼지면 배차 알림이 울리지 않는다는 라이더의 문의와 먹깨비 운영팀의 답변' },
            { src: './img/frontend/mukkebi-mobile.webp', alt: '모바일에서 민원 목록을 살펴보고 새 민원을 작성한 뒤 운영팀 답변을 확인하는 세 화면' }
        ],
        url: ''
    }
);
window.portfolioData.forEach((item) => {
    if (['detail', 'etc'].includes(item.category)) {
        item.skills = ['Photoshop', 'Illustrator', 'Figma'];
    }
});
window.portfolioData.splice(1, 0, {
    id: 47,
    cardTitle: '모두의 발주',
    cardSkills: ['Vue 3', 'Chart.js', 'Tailwind CSS'],
    category: 'frontend',
    categories: ['frontend', 'uiux'],
    title: '모두의 발주 · 매장 발주 관리 대시보드',
    description: '매장 발주 관리 서비스 UI 리디자인과 프론트엔드 구현',
    overview: '매장 운영자가 자주 쓰는 소모품을 주문하고, 발주 금액과 배송 상태를 확인하는 반응형 웹서비스입니다.',
    role: ['대시보드와 발주 신청 화면 리디자인', 'Vue 기반 화면 구현과 반응형 내비게이션 설계'],
    skills: ['Vue 3', 'Vue Router 4', 'Tailwind CSS', 'Vite', 'Chart.js', 'vue-chartjs', 'v-calendar'],
    features: [
        '보유 포인트, 이번 달 발주 금액, 오늘 접수한 건수를 첫 화면에 배치했습니다.',
        '최근 6개월과 12개월의 발주 추이를 비교하고, 달력에서 날짜를 선택해 해당일의 발주 내역을 볼 수 있습니다.',
        '빠른 발주에서 품목을 고르면 수량과 배송지를 입력하는 창이 열립니다. 수량을 바꿀 때마다 총액을 계산하고 잔액이 부족하면 안내합니다.',
        '모바일에서는 주요 메뉴 5개를 화면 하단에 고정하고, 발주 내역은 품목과 금액, 배송 상태 중심으로 보여줍니다.'
    ],
    process: '화면을 옮길 때마다 예시 주문이 달라져 차트와 발주 내역의 금액이 일치하지 않았습니다. 두 화면이 같은 주문 데이터를 참조하도록 바꿔 테스트 발주를 확정하면 잔액과 발주 내역, 월별 합계가 함께 갱신됩니다.',
    verification: '브라우저에서 예시 데이터로 동작하는 데모입니다. 실제 주문과 결제는 진행되지 않습니다.',
    thumbnail: './img/frontend/mobal-dashboard.jpg?v=2',
    image: './img/frontend/mobal-dashboard.jpg?v=2',
    imageCaption: '예시 주문 데이터로 실행한 모두의 발주 대시보드입니다.',
    alt: '모두의 발주 대시보드에 표시된 보유 포인트, 월별 발주 추이, 발주 달력과 배송 내역',
    screenshots: [
        { src: './img/frontend/mobal-order.jpg?v=2', alt: '발주 신청 창에서 식용유첨가제 3통의 수량, 배송지, 총액과 보유 포인트를 확인하는 화면' },
        { src: './img/frontend/mobal-mobile.webp', alt: '모바일 대시보드와 발주 신청, 발주 현황 화면에 공통으로 배치한 하단 메뉴' }
    ],
    url: ''
});

// Compressed previews are for the gallery only. Keep original images for project details.
const previewIds = new Set([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
    19, 20, 21, 22, 23, 24, 25, 26, 27, 30, 32, 33, 34, 35, 36, 37, 38, 39, 40,
    41, 42, 43, 44, 45, 46, 47, 48,
    "ai-sesangmansa-nurse", "ai-bread-errand", "ai-market-prank", "ai-blue-moment-jeju"]);
for (const item of window.portfolioData) {
    if (previewIds.has(item.id)) item.preview = "./img/thumbs/" + item.id + ".webp";
}
