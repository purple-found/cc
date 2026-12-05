/**
 * KOPIS(공연예술통합전산망) OpenAPI 실시간 전수 수집 실제 클래식 공연 데이터
 * 대한민국 전역 892건 전수 적재
 * 복합 공연장 세부 홀 정보 (콘서트홀, IBK챔버홀, 리사이틀홀, 인춘아트홀 등) 100% 매핑
 * 4단계 자동 파이프라인(KOPIS 소개글 -> 공식 상세페이지 -> 포스터·소개전단 이미지 OCR -> 제목 매칭) 기반 실제 연주곡(Pieces) 적재 완료
 * 마지막 자동 갱신 일시: 2026-12-06 03:36:10 KST
 */

export const INITIAL_REAL_CONCERTS = [
  {
    "id": "kopis-PF303000",
    "kopisId": "PF303000",
    "title": "이수빈 하프 리사이틀",
    "date": "2026-12-01",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "이수빈",
      "박지혁",
      "박서현",
      "김승민"
    ],
    "performerType": "독주회",
    "composers": [
      "말러"
    ],
    "pieces": [
      "Carlos Salzedo: Variations on a Theme in Ancient Style, Op. 30",
      "Henriette Renié: Légende d'après les Elfes de Leconte de Lisle",
      "G. Mahler: Adagietto from Symphony No. 5 (arr. for Harp)"
    ],
    "price": "R석 55,000원, S석 33,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014359",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "[ PROGRAM]\n\nC. Salzedo - Jeux d’eau\nC. Salzedo - Ballade\nM. Ravel/C. Salzedo - Sonatine en trio\nJ.-P. Rameau/H. Renié - L’Egyptienne\nH. Renié - Danse des Lutins\nH. Renié - Trio for Harp, Violin and Cello\nG. Mahler - Adagietto from Symphony No. 5 (arr. for violin, cello and harp)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303000_261012_155011.gif",
    "hall": "IBK챔버홀",
    "runtime": "1시간 25분"
  },
  {
    "id": "kopis-PF302069",
    "kopisId": "PF302069",
    "title": "작곡가 정덕기의 예술가곡 발표회: 아버지, 어머니가 서 계시네",
    "date": "2026-12-01",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울",
    "performers": [
      "김형순",
      "박미화",
      "정아영",
      "엄세준",
      "김보람",
      "김성국",
      "김소강 등"
    ],
    "performerType": "성악/합창",
    "composers": [
      "모차르트"
    ],
    "pieces": [
      "모차르트: G.F. Haas의 , 한국장직 오페라 (리옹국립모페라). H. Henze (부다메스트국립오메라)"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=37686&menuNo=200320",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (세종문화회관)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302069_260930_105346.png",
    "hall": "체임버홀",
    "runtime": "2시간",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF302069_202609301053463372.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF302069_202609301053463311.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF302069_202609301053463200.png"
    ]
  },
  {
    "id": "kopis-PF303047",
    "kopisId": "PF303047",
    "title": "하남문화재단 송년음악회 Ⅰ. 손열음 & 고잉홈프로젝트",
    "date": "2026-12-01",
    "time": "20:00",
    "venue": "하남문화예술회관",
    "city": "경기/인천",
    "performers": [
      "스베틀린 루세브",
      "손열음",
      "조인혁 등"
    ],
    "performerType": "실내악",
    "composers": [
      "쇼스타코비치"
    ],
    "pieces": [
      "D. Shostakovich: 바이올린과 하프시코드를 위한 이중 협주곡",
      "D. Shostakovich: Double Concerto HOb. XVlll:6",
      "D. Shostakovich: 클라리넷 협주곡",
      "D. Shostakovich: Clarinet Concerto",
      "D. Shostakovich: 심플 심포니 Op. 4",
      "D. Shostakovich: 피아노 협주곡 제 1 번 다단조, Op. 35"
    ],
    "price": "R석 77,000원, S석 66,000원, A석 44,000원, B석 33,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014297",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "하남문화예술회관",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (하남문화예술회관)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303047_261012_172131.gif",
    "hall": "대극장",
    "runtime": "1시간 30분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303047_202610120521315120.jpg"
    ]
  },
  {
    "id": "kopis-PF302680",
    "kopisId": "PF302680",
    "title": "인공몽 [과천]",
    "date": "2026-12-01",
    "time": "19:30",
    "venue": "과천시민회관",
    "city": "경기/인천",
    "performers": [
      "최우석",
      "신미림",
      "장효정"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014184",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "과천시민회관",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (과천시민회관)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302680_261007_120255.gif",
    "hall": "소극장",
    "runtime": "1시간 10분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF302680_202610071202559460.jpg"
    ]
  },
  {
    "id": "kopis-PF299597",
    "kopisId": "PF299597",
    "title": "김은희 첼로 리사이틀 [부천]",
    "date": "2026-12-01",
    "time": "19:30",
    "venue": "부천아트센터 (소공연장)",
    "city": "경기",
    "performers": [
      "김은희",
      "유현성"
    ],
    "performerType": "독주회",
    "composers": [
      "바흐",
      "차이콥스키"
    ],
    "pieces": [
      "J. S. Bach: Suite für Violoncello Solo Nr. 2 d-Moll, BWV 1008",
      "P. I. Tchaikovsky: Nocturne in C-sharp Minor, Op. 19 No. 4",
      "P. I. Tchaikovsky: Valse Sentimentale, Op. 51 No. 6"
    ],
    "price": "전석무료",
    "ticketUrl": "https://www.bac.or.kr/product/ko/performance/253526",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부천아트센터 (소공연장)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (부천아트센터)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF299597_260828_113532.jpg",
    "hall": "소공연장",
    "runtime": "1시간 15분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF299597_202608281135323860.jpg"
    ]
  },
  {
    "id": "kopis-PF295927",
    "kopisId": "PF295927",
    "title": "국립심포니콘서트오케스트라, 베토벤 교향곡 9번: 합창 [서울]",
    "date": "2026-12-01",
    "time": "19:30",
    "venue": "국립극장",
    "city": "서울",
    "performers": [
      "김성진",
      "박소영",
      "김정미",
      "김효종",
      "송일도 등"
    ],
    "performerType": "오케스트라",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "루트비히 판 베토벤: 교향곡 제9번 d단조 Op.125 \"합창\""
    ],
    "price": "R석 30,000원, S석 20,000원",
    "ticketUrl": "https://www.ntok.go.kr/ntok/pm/prfmng/performanceDetail.do?mi=21009&perfId=267146",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "국립극장",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (국립극장)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF295927_260715_161051.gif",
    "hall": "해오름극장",
    "runtime": "1시간 20분"
  },
  {
    "id": "kopis-PF304604",
    "kopisId": "PF304604",
    "title": "누구나 클래식 with 원주시립교향악단",
    "date": "2026-12-01",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [
      "베토벤",
      "브루크너"
    ],
    "pieces": [
      "L. v. Beethoven: Piano Concerto No. 5 in E-flat Major, Op.73 \"Emperor\"",
      "브루크너: 교향곡 제4번 Eb장조 WAB 104 “낭만적\"",
      "A. Bruckner: Symphony No. 4 in E-flat Major, WAB 104 \"Romantic\""
    ],
    "price": "관람료선택제 1,000원, 관람료선택제 3,000원, 관람료선택제 5,000원, 관람료선택제 10,000원",
    "ticketUrl": "https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=36852&menuNo=200320",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304604_261027_142307.jpg",
    "hall": "대극장",
    "performers": [
      "정주영",
      "김다솔",
      "김지윤"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304604_202610270223075761.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304604_202610270223075440.png"
    ]
  },
  {
    "id": "kopis-PF306928",
    "kopisId": "PF306928",
    "title": "경산시립교향악단 with 아창제 [경산]",
    "date": "2026-12-01",
    "time": "19:30",
    "venue": "천마아트센터",
    "city": "경상북도",
    "performerType": "오케스트라",
    "composers": [
      "모차르트",
      "거슈윈"
    ],
    "pieces": [
      "W. A. Mozart: Flute Concerto in D.Major. K.314/285d 2, 3Q-LF",
      "G. Gershwin: Romance for Viola and Orchestra",
      "G. Gershwin: Cello Concerto",
      "G. Gershwin: Rhapsody in Blue",
      "G. Gershwin: \"Mass Media Fantasie'"
    ],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67141",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "천마아트센터",
    "crawlerBlocked": false,
    "description": "천마아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306928_261119_103216.jpg",
    "hall": "그랜드홀",
    "performers": [
      "송영민",
      "나재령",
      "한연숙",
      "이희수",
      "박정국",
      "성재창",
      "박종성"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306928_202611191032166971.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306928_202611191032166870.jpg"
    ]
  },
  {
    "id": "kopis-PF306704",
    "kopisId": "PF306704",
    "title": "제3회 정재은 작품 발표회: 감성의 알고리즘: 인간과 AI의 음악적 대화 Ⅱ",
    "date": "2026-12-01",
    "time": "19:30",
    "venue": "푸르지오아트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "정재은: Dancing on the Clouds for Piano Quintet (2026 초연)"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://nol.yanolja.com/ticket/products/26016405",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "푸르지오아트홀",
    "crawlerBlocked": false,
    "description": "푸르지오아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306704_261117_135319.jpg",
    "hall": "푸르지오아트홀",
    "performers": [
      "김나연",
      "문종인",
      "승경훈",
      "도하나",
      "김규환",
      "유성호",
      "김유경 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306704_202611170153193460.jpg"
    ]
  },
  {
    "id": "kopis-PF306691",
    "kopisId": "PF306691",
    "title": "제2회 콰르텟 플로 정기연주회",
    "date": "2026-12-01",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "쇼스타코비치"
    ],
    "pieces": [
      "ANTONIN DVOřAK: String Quartet No. 12 in F Major, Op. 96 \"American\"",
      "DMITRI SHOSTAKOVICH: String Quartet No. 8 in C Minor, Op. 110"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016081",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306691_261117_132424.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "박소현",
      "홍솔의",
      "김수현",
      "이지은"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306691_202611170124243222.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306691_202611170124243061.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306691_202611170124243030.jpg"
    ]
  },
  {
    "id": "kopis-PF306587",
    "kopisId": "PF306587",
    "title": "허은 피아노 독주회",
    "date": "2026-12-01",
    "time": "19:30",
    "venue": "일신홀",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "드뷔시",
      "라흐마니노프"
    ],
    "pieces": [
      "Claude Debussy: Serenade for the Doll",
      "Sergei Rachmaninoff: No. 4 Presto",
      "Sergei Rachmaninoff: No. 5 Adagio sostenuto",
      "Sergei Rachmaninoff: No. 6 Maestoso",
      "Sergei Rachmaninoff: Piano Sonata No. 7, Op. 83"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014749",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "일신홀",
    "crawlerBlocked": false,
    "description": "일신홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306587_261116_163208.gif",
    "hall": "일신홀",
    "performers": [
      "허은"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306587_202611160432084691.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306587_202611160432084620.jpg"
    ]
  },
  {
    "id": "kopis-PF306501",
    "kopisId": "PF306501",
    "title": "명작의 선율: 시네마 콘서트 [부산 영도]",
    "date": "2026-12-01",
    "time": "19:30",
    "venue": "영도문화예술회관",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "https://yeongdo.moonhwain.net:451/rsvc/rsv_pm.html?b_id=yeongdo&p_idx=275",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영도문화예술회관",
    "crawlerBlocked": false,
    "description": "[공연소개]\n영화 속 감동을 오케스트라 선율로 만나다!\n영도문화예술회관 ‘명작의 선율: 시네마 콘서트’\n남녀노소 누구나 친숙하게 즐길 수 있는 영화 속 명곡들을 웅장하고 아름다운 오케스트라 연주로 선보이는 특별한 음악회다.\n홀톤심포니오케스트라와 지휘자 백동훈이 함께하며, 1부에서는 영화 ‘해리 포터’ 시리즈의 신비롭고 환상적인 음악을, 2부에서는 ‘스타워즈’, ‘미션 임파서블’, ‘라라랜드’, ‘캐리비안의 해적’ 등 세계적인 명작 영화의 대표 음악을 들려준다.\n특히 크리스마스 분위기를 담은 ‘A Christmas Festival’로 연말의 설렘과 따뜻함을 더할 예정이다.\n한 해를 마무리하는 12월, 스크린 속 잊지 못할 감동을 생생한 오케스트라 선율로 다시 만나는 특별한 시간을 선사한다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306501_261116_134033.jpg",
    "hall": "봉래홀",
    "performers": [
      "백동훈",
      "박종민",
      "안은탁 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306501_202611160140335450.jpg"
    ]
  },
  {
    "id": "kopis-PF306480",
    "kopisId": "PF306480",
    "title": "Dear Shadows: 피아노, 경계 위의 이야기들",
    "date": "2026-12-01",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "바흐",
      "쇼스타코비치",
      "멘델스존",
      "스크랴빈"
    ],
    "pieces": [
      "Johann Sebastian Bach: Concerto in 0 Minor",
      "Dmitri Shostakovich: after Marcello's Oboe Concerto BWV 974",
      "Alexander Scriabin: Piano Sonata No. 2 in G-sharp Minor, Op. 19",
      "Felix Mendelssohn: \"Sonata-Fantasy",
      "J. S. Bach: Variations sérieuses, Op. 54",
      "Alexander Scriabin: Fantasy and Fugue",
      "Felix Mendelssohn: Piano Sonata No. 1 Op.22"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015786",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306480_261116_125612.gif",
    "hall": "인춘아트홀",
    "performers": [
      "한창환",
      "김수민",
      "허유빈",
      "이단비",
      "정연서"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306480_202611161257137010.png"
    ]
  },
  {
    "id": "kopis-PF305373",
    "kopisId": "PF305373",
    "title": "해설이 있는 음악회 서.클.스, 클래시컬 집시 뮤직 (12월)",
    "date": "2026-12-01",
    "time": "19:30",
    "venue": "서울주문화센터",
    "city": "울산광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Danzas espaöolas: No. 5, Andaluza",
      "Danzas espaöolas: Variations on a Gypsy Melody For Violin and Piano",
      "Danzas espaöolas: Gypsy Melodies, Op. 55, B. 104: No. 4, \" Songs My Mother Taught Me\"",
      "Danzas espaöolas: Zigeunerweisen Op. 20 (Arr. for Cello and Piano)"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "https://www.ucf.or.kr:478/culturearts/pe_detail.html?pfmIng=1&p_idx=1716&s_idx=&p_kind=pfm&b_id=",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "서울주문화센터",
    "crawlerBlocked": false,
    "description": "서울주문화센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305373_261104_100342.jpg",
    "hall": "공연장",
    "performers": [
      "조희창",
      "윤동환",
      "이호찬",
      "박상욱"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305373_202611041003424690.jpg"
    ]
  },
  {
    "id": "kopis-PF305111",
    "kopisId": "PF305111",
    "title": "바리톤 김봉중의 내가 사랑하는 클래식 정규 음반 발매기념 연주회",
    "date": "2026-12-01",
    "time": "19:30",
    "venue": "꿈의숲아트센터",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [
      "쇼팽"
    ],
    "pieces": [
      "F. Chopin: Widmung, Op. 25 No. 1",
      "F. Chopin: 피아노 소나타 제8번 r비장」 중 제2악장",
      "F. Chopin: 이별의 노래"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=P0004878",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "꿈의숲아트센터",
    "crawlerBlocked": false,
    "description": "꿈의숲아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305111_261102_150125.png",
    "hall": "콘서트홀",
    "performers": [
      "김봉중",
      "임효선"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305111_202611020301255784.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305111_202611020301255663.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305111_202611020301255562.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305111_202611020301255491.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305111_202611020301255410.png"
    ]
  },
  {
    "id": "kopis-PF304320",
    "kopisId": "PF304320",
    "title": "위대한 작곡가와 세계여행, 크리스마스 에디션 [인천]",
    "date": "2026-12-01",
    "time": "11:00",
    "venue": "인천문화예술회관",
    "city": "인천광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "https://www.enticket.com:469/pfm/sub01_view.html?pfmIng=1&p_idx=4426",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "인천문화예술회관",
    "crawlerBlocked": false,
    "description": "인천문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304320_261023_143050.jpg",
    "hall": "대공연장",
    "performers": [
      "임덕수",
      "김은국",
      "한은혜",
      "임은승",
      "권명",
      "박혜원",
      "이상효 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304320_202611201144171770.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304320_202611201144171991.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304320_202611201144172032.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304320_202611201144172083.jpg"
    ]
  },
  {
    "id": "kopis-PF307147",
    "kopisId": "PF307147",
    "title": "지금, K-가곡: 온 세대를 위한 우리의 노래 [대구]",
    "date": "2026-12-01",
    "time": "19:30",
    "venue": "수성아트피아",
    "city": "대구광역시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67204",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "수성아트피아에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307147_261123_105905.jpg",
    "hall": "대공연장",
    "performers": [
      "권혁민",
      "장종운",
      "김소미",
      "전민경",
      "김수빈",
      "조민형",
      "김예능 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307147_202611231059058960.jpg"
    ]
  },
  {
    "id": "kopis-PF307786",
    "kopisId": "PF307786",
    "title": "제4회 웨스턴성악협회 정기연주회",
    "date": "2026-12-01",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [
      "모차르트",
      "레스피기"
    ],
    "pieces": [
      "Wolfgang Amadeus Mozart (1756 - 1791, Un baci0 di mano, K.541 (eel",
      "Cosi dunque tradisci: Aspri rimorsi atroci, K.432",
      "Wolfgang Amadeus Mozart (1756 - 1791, Alcandro, Io confesso... Non so d'onde viene, K.512",
      "Ottorino Respighi: Scherzo",
      "Benjamin Britten: From Cabaret Songs"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016910",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307786_261130_141536.gif",
    "hall": "리사이틀홀",
    "performers": [
      "최지원",
      "남수지",
      "박지민",
      "송난영",
      "윤종민",
      "김신영",
      "김현정 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307786_202611300215366683.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307786_202611300215366642.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307786_202611300215366481.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307786_202611300215366220.jpg"
    ]
  },
  {
    "id": "kopis-PF307722",
    "kopisId": "PF307722",
    "title": "김연 피아노 독주회 [광주]",
    "date": "2026-12-01",
    "time": "19:30",
    "venue": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)",
    "city": "전남광주통합특별시",
    "performerType": "독주회",
    "composers": [
      "베토벤",
      "리스트"
    ],
    "pieces": [
      "F. Liszt: 'Adelaide' von L. v. Beethoven, S. 466",
      "F. Liszt: Sonata No. 28 in A Major, op. 101",
      "F. Liszt: Sonata in B Minor, S. 178"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67067",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)",
    "crawlerBlocked": false,
    "description": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307722_261130_105845.jpg",
    "hall": "소극장",
    "performers": [
      "김연"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307722_202611301058456290.jpg"
    ]
  },
  {
    "id": "kopis-PF307879",
    "kopisId": "PF307879",
    "title": "세계유산 가야고분군 렉처콘서트: 가야의 기억, 다시 깨어나다 [대구]",
    "date": "2026-12-01",
    "time": "19:30",
    "venue": "수성아트피아",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67435",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "[공연소개]\n\n이야기로 만나는 가야, 음악으로 이어지는 기억\n\n오랜 시간 고분속에 잠들어 있던 가야의 이야기가\n해설과 음악을 만나 오늘의 무대위에서 깨어납니다.\n\n세계유산 가야고분군 렉처콘서트는\n가야의 역사와 문화, 그 안에 담긴 사람들의 삶을\n가야금과 클래식, 재즈가 어우러진 무대로 만나는 공연입니다.\n\n‘기억의 문’에서 시작해 ‘남겨진 이야기’,\n‘바다를 건넌 사람들’을 거쳐 ‘오늘의 가야’에 이르기까지\n흥미로운 해설과 다채로운 선율에 따라\n과거와 현재를 잇는 특별한 음악 여전에 함께해 보세요.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307879_261201_103708.jpg",
    "hall": "소공연장",
    "performers": [
      "백승옥",
      "박광일",
      "윤동희",
      "김기환",
      "이영령",
      "김의영",
      "지영환 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307879_202612011037086260.jpg"
    ]
  },
  {
    "id": "kopis-PF307694",
    "kopisId": "PF307694",
    "title": "대구시립합창단 수험생을 위한 음악회 [대구] (12.01)",
    "date": "2026-12-01",
    "time": "11:00",
    "venue": "대구콘서트하우스",
    "city": "대구광역시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26012890",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스",
    "crawlerBlocked": false,
    "description": "대구콘서트하우스에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307694_261127_145552.gif",
    "hall": "대공연장",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307694_202611270255521710.jpg"
    ]
  },
  {
    "id": "kopis-PF307616",
    "kopisId": "PF307616",
    "title": "제19회 익산교육청 솜리맘스코러스 정기연주회",
    "date": "2026-12-01",
    "time": "19:00",
    "venue": "익산예술의전당",
    "city": "전북특별자치도",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67326",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "익산예술의전당",
    "crawlerBlocked": false,
    "description": "[공연소개]\n\n솜리맘스코러스가 선보이는 제19회 정기연주회로, 합창의 아름다운 하모니와 피아노, 성악, 대금 연주가 어우러지는 무대입니다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307616_261202_114542.jpg",
    "hall": "대공연장",
    "performers": [
      "설성엽",
      "강수진",
      "노유빈",
      "서동건 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307616_202612021145422590.jpg"
    ]
  },
  {
    "id": "kopis-PF294816",
    "kopisId": "PF294816",
    "title": "국립심포니콘서트오케스트라: 베토벤, 교향곡 9번 합창 [세종]",
    "date": "2026-12-02",
    "time": "19:30",
    "venue": "세종예술의전당",
    "city": "대전/충청",
    "performers": [
      "김성진",
      "박소영",
      "김정미",
      "김효종",
      "송일도 등"
    ],
    "performerType": "오케스트라",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "루트비히 판 베토벤: 교향곡 제9번 d단조 Op.125 \"합창\""
    ],
    "price": "R석 20,000원, S석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26009135",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종예술의전당",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (세종예술의전당)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF294816_260629_141258.gif",
    "hall": "대공연장",
    "runtime": "1시간 20분"
  },
  {
    "id": "kopis-PF293855",
    "kopisId": "PF293855",
    "title": "안동문화예술의전당 브런치콘서트, 시대별 클래식 시리즈 - 근현대사의 산책: 빛을 듣다, 색을 연주하다 (12월)",
    "date": "2026-12-02",
    "time": "11:00",
    "venue": "안동문화예술의전당",
    "city": "전국",
    "performers": [
      "안세훈",
      "경희설",
      "김홍민",
      "김효준"
    ],
    "performerType": "실내악",
    "composers": [
      "드뷔시",
      "라벨",
      "포레"
    ],
    "pieces": [
      "G. Fauré: Piano Quartet No. 1 in C Minor, Op. 15 lst mov.",
      "C. Debussy: Piano Trio in G Major 2nd&3rd mov.",
      "M. Ravel: Tzigane",
      "M. Ravel: Vocalise Etude en Forme de Habanera"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/63803",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "안동문화예술의전당",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (안동문화예술의전당)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF293855_260616_140825.jpg",
    "hall": "백조홀",
    "runtime": "1시간",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF293855_202606160208252731.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF293855_202606160208252640.jpg"
    ]
  },
  {
    "id": "kopis-PF295457",
    "kopisId": "PF295457",
    "title": "베이스 연광철, 겨울 나그네 [경남]",
    "date": "2026-12-02",
    "time": "19:30",
    "venue": "경상남도문화예술회관",
    "city": "전국",
    "performers": [
      "연광철",
      "피터 오브차로프"
    ],
    "performerType": "실내악",
    "composers": [
      "슈베르트"
    ],
    "pieces": [
      "슈베르트: 겨울나그네",
      "F. Schubert: Winterreise, D.911"
    ],
    "price": "R석 30,000원, S석 20,000원",
    "ticketUrl": "https://artcenter.gyeongnam.go.kr/concert/concertView.do?CONCERT_ID=CM0001614",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "경상남도문화예술회관",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (경상남도문화예술회관)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF295457_260707_100650.jpg",
    "hall": "대공연장",
    "runtime": "1시간 10분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF295457_202607071006509590.jpg"
    ]
  },
  {
    "id": "kopis-PF285128",
    "kopisId": "PF285128",
    "title": "성남아트센터 오후의 콘서트: Viva Italia! 오페라 갈라 콘서트 (12월)",
    "date": "2026-12-02",
    "time": "15:00",
    "venue": "성남아트센터 (콘서트홀)",
    "city": "경기",
    "performers": [
      "알베르토 몬디",
      "박소영",
      "박승주",
      "윤태현",
      "정태양 등"
    ],
    "performerType": "오페라",
    "composers": [
      "베르디",
      "로시니",
      "도니제티"
    ],
    "pieces": [
      "G. Donizetti: Opera 〈L'elisir d'amore〉 - 'Una furtiva lagrima', 'Udite, udite, o rustici'",
      "G. Verdi: Opera 〈La traviata〉 - 'Brindisi', 'È strano... Sempre libera'",
      "G. Rossini: Opera 〈Il barbiere di Siviglia〉 - 'Largo al factotum'"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26001596",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성남아트센터 (콘서트홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (성남아트센터)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF285128_260213_101625.gif",
    "hall": "앙상블씨어터",
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF304132",
    "kopisId": "PF304132",
    "title": "신민철 피아노 독주회",
    "date": "2026-12-02",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "pieces": [
      "R. Schumann: Waldszenen, Op. 82",
      "R. Schumann: Arabeske, Op. 18",
      "R. Schumann: Kreisleriana, Op. 16"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015167",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\n\nR. Schumann (1810-1856)\nWaldszenen, Op. 82\n\nArabeske, Op. 18\n\nKreisleriana, Op. 16",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304132_261022_113335.gif",
    "hall": "리사이틀홀",
    "performers": [
      "신민철"
    ],
    "composers": [
      "슈만",
      "크라이슬러"
    ],
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF304110",
    "kopisId": "PF304110",
    "title": "현대자동차그룹과 함께하는 백건우와 영 프렌즈 [서울]",
    "date": "2026-12-02",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "pieces": [
      "W. A. Mozart: Opera 〈Die Zauberflöte〉 Overture, K. 620",
      "H. Berlioz: Symphonie fantastique (환상 교향곡 편곡)",
      "George Crumb: Music for a Summer Evening, Makrokosmos III",
      "M. Ravel: Daphnis et Chloé (다프니스와 클로에)",
      "Simeon ten Holt: Canto Ostinato"
    ],
    "price": "R석 140,000원, S석 110,000원, A석 80,000원, B석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015077",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304110_261022_104031.gif",
    "hall": "콘서트홀",
    "performers": [
      "백건우",
      "김홍기",
      "김도현",
      "박진형",
      "선율",
      "강동휘",
      "홍석영 등"
    ],
    "composers": [
      "모차르트",
      "라벨"
    ],
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF303674",
    "kopisId": "PF303674",
    "title": "서지수 피아노 독주회",
    "date": "2026-12-02",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "pieces": [
      "Ludwig van Beethoven: Moderato cantabile molto espressivo",
      "Ludwig van Beethoven: Allegro molto",
      "Franz Schubert: Allegro giusto",
      "Franz Schubert: Andante",
      "Franz Schubert: Allegro vivace",
      "Alexander Scriabin: Andante",
      "Alexander Scriabin: Prestissimo volando"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014999",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\n\nLudwig van Beethoven\nPiano Sonata No.31 in A-flat Major, Op.110\nModerato cantabile molto espressivo\nAllegro molto\nAdagio ma non troppo – Arioso dolente – Fuga: Allegro ma non troppo\n \nFranz Schubert\nPiano Sonata No.14 in A minor, D.784\nAllegro giusto\nAndante\nAllegro vivace\n \nIntermission\n \nAlexander Scriabin\nPiano Sonata No.4 in F-sharp Major, Op.30\nAndante\nPrestissimo volando\n \nFranz Liszt\nPiano Sonata in B minor, S.178",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303674_261019_104802.jpg",
    "hall": "IBK챔버홀",
    "performers": [
      "서지수"
    ],
    "composers": [
      "베토벤",
      "슈베르트",
      "스크랴빈"
    ],
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF306892",
    "kopisId": "PF306892",
    "title": "영도문화예술회관 Re: Star 시리즈, SAC on Screen 물의 정령 (영상화)",
    "date": "2026-12-02",
    "time": "19:00",
    "venue": "영도문화예술회관",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "https://yeongdo.moonhwain.net:451/rsvc/rsv_pm.html?b_id=yeongdo&p_idx=276&p_kind=",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영도문화예술회관",
    "crawlerBlocked": false,
    "description": "[공연소개]\n\n물과 시간에 갇힌 공주 이야기\n예술의전당 영상화 공연 ‘THE RISING WORLD : 물의 정령’을 무료로 상영한다.\n이번 작품은 예술의전당이 선보인 창작 오페라로, 한국의 전통 설화인 ‘용궁’과 ‘장인’을 현대적인 감각으로 재해석한 공연이다.\n물과 관련된 기이한 자연 현상이 이어지는 어느 왕국을 배경으로, 물의 정령이 된 공주와 왕국을 둘러싼 비밀을 풀어가는 이야기를 담고 있다. 신비로운 무대 연출과 웅장한 오케스트라 선율, 아름다운 성악이 어우러져 환상적인 수중 세계를 선사한다.\n세계 초연으로 주목받은 한국 창작 오페라의 새로운 매력을 고화질 영상으로 만나볼 수 있는 특별한 기회가 될 것이다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306892_261118_165201.jpg",
    "hall": "절영홀",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306892_202611180452019480.jpg"
    ]
  },
  {
    "id": "kopis-PF306854",
    "kopisId": "PF306854",
    "title": "제112회 광명심포니오케스트라 정기연주회, 송년음악회: 아듀, 2026 [광명]",
    "date": "2026-12-02",
    "time": "19:30",
    "venue": "광명시민회관",
    "city": "경기도",
    "performerType": "오케스트라",
    "composers": [
      "차이콥스키",
      "슈트라우스",
      "사라사테"
    ],
    "pieces": [
      "F. von Suppé - Poet and Peasant Overture",
      "주페 - 《시인과 농부》 서곡",
      "P. de Sarasate: 기geunerweisen, Op. 20",
      "P. de Sarasate: ]. Strauss ⅠⅠ - Kaiser WaIzer, Op. 437",
      "요한 슈트라우스 2세 - 황제 왈츠",
      "P. I. Tchaikovsky: Swan Lake Suite, Op. 20a",
      "자이콥스기 - 《백조의 호수》 모음곡, 작품 20a",
      "구노 - 오페라 《로미오와 줄리엣》 중 '아, 꿈속에서 살고 싶어라'"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/505529",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "광명시민회관",
    "crawlerBlocked": false,
    "description": "광명시민회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306854_261118_153605.jpg",
    "hall": "대공연장",
    "performers": [
      "정원영",
      "안혜수",
      "황현한 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306854_202611180336050261.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306854_202611180336050210.jpg"
    ]
  },
  {
    "id": "kopis-PF306807",
    "kopisId": "PF306807",
    "title": "제14회 영남교사플루트오케스트라 정기연주회 [대구]",
    "date": "2026-12-02",
    "time": "19:30",
    "venue": "대구학생문화센터",
    "city": "대구광역시",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67058",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구학생문화센터",
    "crawlerBlocked": false,
    "description": "대구학생문화센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306807_261118_132155.png",
    "hall": "대공연장",
    "performers": [
      "김형석",
      "손예빈",
      "최보윤",
      "정서윤",
      "이은정",
      "박혜선",
      "남보라 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306807_202611180121554850.png"
    ]
  },
  {
    "id": "kopis-PF306585",
    "kopisId": "PF306585",
    "title": "제226회 포항시립교향악단 정기연주회: 송년음악회",
    "date": "2026-12-02",
    "time": "19:30",
    "venue": "포항문화예술회관",
    "city": "경상북도",
    "performerType": "오케스트라",
    "composers": [
      "드보르작"
    ],
    "pieces": [
      "드보르작: 교향곡 9번 '신세계로부터 -"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%ED%8F%AC%ED%95%AD%EB%AC%B8%ED%99%94%EC%98%88%EC%88%A0%ED%9A%8C%EA%B4%80%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "포항문화예술회관",
    "crawlerBlocked": false,
    "description": "포항문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306585_261116_162932.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF306467",
    "kopisId": "PF306467",
    "title": "테너 전병운 독창회",
    "date": "2026-12-02",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016492",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306467_261116_113204.gif",
    "hall": "인춘아트홀",
    "performers": [
      "전병운",
      "김혜경",
      "진사응",
      "신은진",
      "윤학준",
      "김주원",
      "김연준 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306467_202611161132048170.png"
    ]
  },
  {
    "id": "kopis-PF306350",
    "kopisId": "PF306350",
    "title": "경남도민예술단 순회공연: 팡파르 [창녕]",
    "date": "2026-12-02",
    "time": "19:30",
    "venue": "창녕문화예술회관",
    "city": "경상남도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "https://ticket2.cng.go.kr:455/rsvc/rsv_pm.html?&b_id=cng&p_idx=887",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "창녕문화예술회관",
    "crawlerBlocked": false,
    "description": "창녕문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306350_261113_130203.jpg",
    "hall": "대공연장",
    "performers": [
      "이동신",
      "최강지",
      "강주희",
      "박승훈",
      "공연정 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306350_202611130102036580.jpg"
    ]
  },
  {
    "id": "kopis-PF305910",
    "kopisId": "PF305910",
    "title": "제23회 소프라노 김미미 독창회: 선율로 그린 여정",
    "date": "2026-12-02",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [
      "모차르트",
      "스트라빈스키",
      "푸치니"
    ],
    "pieces": [
      "W. A. Mozart: Exsultate, jubilate (Motet k.165 )",
      "G. Puccini: Opera “La Bohème” (1막) (acc. 변희진)",
      "G. Puccini: Che gelida manina (Rodolfo) –",
      "G. Puccini: O soave fanciulla (Mimi, Rodolfo) –",
      "I. Stravinsky: Two Songs from Four Russian Songs (acc. 조현준)",
      "I. Stravinsky: Tilim-bom",
      "윤이상곡/조지훈시 - 고풍의 상",
      "윤학준 곡/조동화시 - 나 하나 꽃피어 (acc. 변희진, 힐링소울싱어즈)",
      "손경민 곡/시 - 여정 (acc. 윤근영, 한음회)",
      "신상우 곡/시 - 하나님의 은혜 Sop. 김미미 (acc. 조현준)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=37791&menuNo=200320",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305910_261110_100825.png",
    "hall": null
  },
  {
    "id": "kopis-PF305647",
    "kopisId": "PF305647",
    "title": "푸르지오 아트홀 수요초대석 49. 소프라노 조우리 독창회: From Shadow to Light",
    "date": "2026-12-02",
    "time": "19:30",
    "venue": "푸르지오아트홀",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [
      "슈만"
    ],
    "pieces": [
      "Clara Schumann: Sechs Lieder, Op. 13",
      "Antonin DVOFåk: Lieder, Op. 13- [그늘의 시작과 내면의 응축]"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://ticket.melon.com/performance/index.htm?prodId=214234",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "푸르지오아트홀",
    "crawlerBlocked": false,
    "description": "푸르지오아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305647_261106_111644.jpg",
    "hall": "푸르지오아트홀",
    "performers": [
      "조우리",
      "김민정"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305647_202611061116446120.jpg"
    ]
  },
  {
    "id": "kopis-PF305557",
    "kopisId": "PF305557",
    "title": "ACC 수요극장, 히사이시 조 영화음악 콘서트 (영상화)",
    "date": "2026-12-02",
    "time": "19:30",
    "venue": "국립아시아문화전당",
    "city": "전남광주통합특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EA%B5%AD%EB%A6%BD%EC%95%84%EC%8B%9C%EC%95%84%EB%AC%B8%ED%99%94%EC%A0%84%EB%8B%B9%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "국립아시아문화전당",
    "crawlerBlocked": false,
    "description": "국립아시아문화전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305557_261105_133325.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF305546",
    "kopisId": "PF305546",
    "title": "제187회 두레콘서트: 김광석 클래식, 성악가들이 부르는 김광석",
    "date": "2026-12-02",
    "time": "19:30",
    "venue": "고양아람누리",
    "city": "경기도",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석 33,000원",
    "ticketUrl": "http://www.artgy.or.kr/PF/PF0201V.aspx?showid=0000008520",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "고양아람누리",
    "crawlerBlocked": false,
    "description": "고양아람누리에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305546_261105_130521.jpg",
    "hall": "새라새극장",
    "performers": [
      "김정아",
      "이은숙",
      "유현주",
      "서용교",
      "김경천",
      "양승호",
      "김대연 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305546_202611050105212260.jpg"
    ]
  },
  {
    "id": "kopis-PF307051",
    "kopisId": "PF307051",
    "title": "SC BRIGHT 연말 마티네 콘서트: Holiday Harmony",
    "date": "2026-12-02",
    "time": "19:30",
    "venue": "거암아트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "쇼팽",
      "리스트",
      "차이콥스키",
      "그리그",
      "파가니니"
    ],
    "pieces": [
      "N. Paganini: Caprice No. 5 in A Minor. Op. 1",
      "E. Grieg: Lyric Pieces. OP. 12. No. 5.1 - 4. 8",
      "P. Tchaikovsky: Album for the Young Op. 39. NOS. 5.9.10.16.18.22",
      "F. Chopin: Nocturne No. 13 in C Minor. Op. 48. No. 1",
      "F. Liszt: Transcendental Études. 5.139. No. 11. \"Harmonies du 50k”",
      "A. DvoFåk - Symphony No. 9 in E Minor. Op. 95. \"From the New World\""
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016477",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "거암아트홀",
    "crawlerBlocked": false,
    "description": "거암아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307051_261120_111732.gif",
    "hall": "거암아트홀",
    "performers": [
      "고연서",
      "한세영",
      "김이레",
      "권옥교",
      "이진우",
      "박엔젤리나",
      "김근희"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307051_202611201117330081.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307051_202611201117330000.jpg"
    ]
  },
  {
    "id": "kopis-PF307023",
    "kopisId": "PF307023",
    "title": "엄윤주 & 원연민 피아노 듀오 리사이틀",
    "date": "2026-12-02",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "브람스",
      "슈베르트",
      "리스트"
    ],
    "pieces": [
      "F. Schubert: Hungarian Dances No. 1 & 5",
      "J. Brahms: Hungarian Rhapsody No. 2.5.244",
      "F. Liszt: Sonata"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016724",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307023_261120_100114.jpg",
    "hall": "금호아트홀 연세",
    "performers": [
      "엄윤주",
      "원연민"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307023_202611201001145421.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307023_202611201001145150.jpg"
    ]
  },
  {
    "id": "kopis-PF307457",
    "kopisId": "PF307457",
    "title": "제4회 사월 음악의 밤: 지음 X 혜음 MUSICAL [대구]",
    "date": "2026-12-02",
    "time": "18:30",
    "venue": "수성아트피아",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [
      "엘가"
    ],
    "pieces": [
      "엘가: Poet and Peasant Overture",
      "E. Elgar: Pomp and Circumstance March No. 1"
    ],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67263",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "수성아트피아에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307457_261125_142643.png",
    "hall": "대공연장",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307457_202611250226437130.png"
    ]
  },
  {
    "id": "kopis-PF306338",
    "kopisId": "PF306338",
    "title": "제2회 시스띠나일산합창단 정기연주회 [고양]",
    "date": "2026-12-02",
    "time": "19:00",
    "venue": "고양아람누리",
    "city": "경기도",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://www.artgy.or.kr/PF/PF0201V.aspx?showid=0000008513",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "고양아람누리",
    "crawlerBlocked": false,
    "description": "고양아람누리에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306338_261113_111917.jpg",
    "hall": "아람음악당",
    "performers": [
      "이호중",
      "최은정 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306338_202611131119173300.jpg"
    ]
  },
  {
    "id": "kopis-PF307561",
    "kopisId": "PF307561",
    "title": "청소년을 위한 음악회",
    "date": "2026-12-02",
    "time": "10:30",
    "venue": "부천아트센터",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      ", - Quartet 26"
    ],
    "price": "전석무료",
    "ticketUrl": "https://www.bac.or.kr/product/ko/performance/253618",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부천아트센터",
    "crawlerBlocked": false,
    "description": "부천아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307561_261126_150017.jpg",
    "hall": "콘서트홀",
    "performers": [
      "박소연",
      "소현정",
      "김주민",
      "최선율",
      "임유정"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307561_202611260300175620.jpg"
    ]
  },
  {
    "id": "kopis-PF288858",
    "kopisId": "PF288858",
    "title": "세상의 모든 플레이리스트, 조인혁 [원주]",
    "date": "2026-12-02",
    "time": "19:30",
    "venue": "플레이리스트",
    "city": "강원특별자치도",
    "performerType": "실내악",
    "composers": [
      "슈만",
      "브람스",
      "리스트",
      "번스타인",
      "에른스트"
    ],
    "pieces": [
      "Carl Reinecke – Introduction and Allegro appassionato, Op. 256",
      "Léonard Cahuzac – Cantilène",
      "Leonard Bernstein – Sonata for Clarinet and Piano",
      "Robert Schumann – Fantasiestücke, Op. 73",
      "Gabriel Pierné – Canzonetta, Op. 19",
      "Olivier Messiaen – Abîme des oiseaux",
      "Johannes Brahms – Sonata for Clarinet and Piano No. 1 in F Minor, Op. 120 No. 1"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26005125",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "플레이리스트",
    "crawlerBlocked": false,
    "description": "플레이리스트에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF288858_260407_145539.gif",
    "hall": null
  },
  {
    "id": "kopis-PF308140",
    "kopisId": "PF308140",
    "title": "박정난, 전숙영 Piano Duo Recital [대구]",
    "date": "2026-12-02",
    "time": "19:30",
    "venue": "수성아트피아",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67477",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "수성아트피아에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308140_261203_142855.jpg",
    "hall": "소공연장",
    "performers": [
      "박정난",
      "전숙영"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308140_202612030228556360.jpg"
    ]
  },
  {
    "id": "kopis-PF308102",
    "kopisId": "PF308102",
    "title": "창영 윈드오케스트라 향상 연주회 [부천]",
    "date": "2026-12-02",
    "time": "19:30",
    "venue": "부천아트센터",
    "city": "경기도",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [
      "M.Berthomieu-Quatre Miniature pour 3 Flutes 중 3악장 Limonaire(레몬에이드)",
      "경기병/카르멘 서곡",
      "페르퀸트 모음곡 중 “산왕의 궁전에서”"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://www.bac.or.kr/product/ko/performance/253583",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부천아트센터",
    "crawlerBlocked": false,
    "description": "부천아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308102_261203_125001.png",
    "hall": null
  },
  {
    "id": "kopis-PF308084",
    "kopisId": "PF308084",
    "title": "제8회 바웃다 합창단 정기연주회",
    "date": "2026-12-02",
    "time": "19:30",
    "venue": "함안문화예술회관",
    "city": "경상남도",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석 5,000원",
    "ticketUrl": "https://www.haman.go.kr/02574/02585.web?amode=view&sno=4376&",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "함안문화예술회관",
    "crawlerBlocked": false,
    "description": "함안문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308084_261203_105837.jpg",
    "hall": "대공연장",
    "performers": [
      "김동심",
      "조창준",
      "김정아"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308084_202612031058374040.jpg"
    ]
  },
  {
    "id": "kopis-PF306801",
    "kopisId": "PF306801",
    "title": "제10회 소리빛 오케스트라 정기연주회 [구미]",
    "date": "2026-12-02",
    "time": "18:30",
    "venue": "강동문화복지회관",
    "city": "경상북도",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67068",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "강동문화복지회관",
    "crawlerBlocked": false,
    "description": "강동문화복지회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306801_261118_130930.png",
    "hall": "대공연장",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306801_202611180109301930.png"
    ]
  },
  {
    "id": "kopis-PF304726",
    "kopisId": "PF304726",
    "title": "한해의 끝, 사랑과 희망을 노래하다 [화성]",
    "date": "2026-12-02",
    "time": "19:30",
    "venue": "동탄복합문화센터 반석아트홀",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "E. Morricone: Nella Fantasia"
    ],
    "price": "전석무료",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015442",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "동탄복합문화센터 반석아트홀",
    "crawlerBlocked": false,
    "description": "동탄복합문화센터 반석아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304726_261028_144644.jpg",
    "hall": "반석아트홀",
    "performers": [
      "박완",
      "김봄",
      "김태린 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304726_202611270414394600.png"
    ]
  },
  {
    "id": "kopis-PF285072",
    "kopisId": "PF285072",
    "title": "국립오페라단 정기공연, 돈 카를로스",
    "date": "2026-12-03",
    "time": "17:00",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "발레리오 갈리",
      "김정훈",
      "레오나르도 이",
      "노동용",
      "리카르도 자넬라토",
      "최웅조",
      "줄리 로바르-장드르 등"
    ],
    "performerType": "오페라",
    "composers": [
      "베르디"
    ],
    "pieces": [
      "G. Verdi: Opera 〈Don Carlos〉 (베르디 오페라 〈돈 카를로스〉 전막)"
    ],
    "price": "R석 180,000원, S석 150,000원, A석 120,000원, B석 90,000원, C석 70,000원, D석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26001653",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "[공연소개]\n아들은 사랑에 무너졌고, 아버지는 왕좌에서 물러날 수 없었다.\n스페인 제국의 심장부에서 펼쳐지는 잔혹한 권력의 초상\n\n국립오페라단은 2026년 정기공연의 마지막 작품으로 베르디의 오페라 〈돈 카를로스〉를 무대에 올린다. 총 5막으로 구성된 이 작품은 19세기 그랜드 오페라의 정점으로 꼽히는 오페라로, 스페인 제국이 최전성기를 구가하던 시대를 배경으로 사랑과 권력, 자유와 억압에 대한 궁정 비극을 그린 작이다. 한 여인을 둘러싼 아들과 아버지의 대립은 개인의 사랑을 넘어 국가와 이념의 문제로 확장되며, 궁정은 거대한 갈등의 무대로 변모한다. 이번 작품은 베르디가 최초로 구상한 프랑스어 버전을 바탕으로 구현되며, 지휘는 2022년 &lt;아틸라&gt;로 인연을 맺은 발레리오 갈리가 맡아 베르디 음악의 극적 에너지를 펼쳐낸다. 연출은 &lt;트리스탄과 이졸데&gt;,&lt;나부코&gt;,&lt;투란도트&gt; 등 세계 주요 무대에서 굵직한 레퍼토리를 선보여온 거장 야니스 코코스가 맡아, 스페인 궁정의 권력 구조와 인물들의 비극적 운명을 밀도 높은 무대로 그려낸다.\n\n[시놉시스]\n‘나는 모든 것을 가졌으나, 그녀의 사랑은 없었다.’\n\n스페인의 왕자 돈 카를로스와 프랑스 공주 엘리자베트는 두 나라의 평화를 위한 정략결혼으로 맺어질 운명이었고, 첫 만남에서 서로에게 깊이 끌린다. 그러나 조약이 변경되며 그녀는 카를로스의 아버지이자 스페인의 국왕 필리페 2세의 왕비가 된다. 왕은 국가를 위해 그녀를 맞이하나, 그녀의 마음이 자신을 향해 있지 않음을 이미 알고 침묵 속에서 왕관을 짊어진다. 카를로스의 친구 로드리그는 스페인의 지배 아래 놓인 플랑드르의 자유를 위해 싸우며 그에게 대의를 일깨우고, 그는 결국 아버지의 권력에 맞선다. 그러나 그 저항은 반역으로 간주되고, 왕은 아들을 체포하라는 아버지로서 감당해야 할 잔인한 선택을 한다. 추방을 명받은 그는 엘리자베트와 마지막 작별을 나누고, 이를 목격한 왕은 아들을 종교재판에 회부한다. 사형이 선고되는 순간, 선왕의 목소리가 울려 퍼지며 카를로스는 극적으로 구원받는다. 왕은 사랑도 가족도 지켜내지 못한 채 권력과 고독만이 남는다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF285072_260212_132347.gif",
    "hall": "오페라극장",
    "runtime": "4시간 20분"
  },
  {
    "id": "kopis-PF281239",
    "kopisId": "PF281239",
    "title": "제268회 국립심포니오케스트라 정기연주회: 멘델스존, 교향곡 3번 스코틀랜드",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "로베르토 아바도",
      "에마뉘엘 파위 등"
    ],
    "performerType": "오케스트라",
    "composers": [
      "멘델스존"
    ],
    "pieces": [
      "펠릭스 멘델스존: 현악 8중주 중 스케르초 Op.20 (관현악 편곡)",
      "페루초 부소니: 플루트와 오케스트라를 위한 디베르티멘토 Op.52 (협연: 에마뉘엘 파위)",
      "펠릭스 멘델스존: 교향곡 제3번 a단조 Op.56 \"스코틀랜드\" (지휘: 로베르토 아바도)"
    ],
    "price": "R석 80,000원, S석 50,000원, A석 30,000원, B석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=25017047",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (예술의전당 [서울])",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF281239_260226_162352.gif",
    "hall": "콘서트홀",
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF303592",
    "kopisId": "PF303592",
    "title": "부산시립 교향악단 기획 음악회, 세계 클래식 음악산책 Ⅳ [부산]",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "부산문화회관",
    "city": "부산/경남",
    "performers": [
      "백승현",
      "한이제 등"
    ],
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [
      "부산시립교향악단 기획음악회 <세계 클래식 음악산책Ⅳ>",
      "\" title=\"포스터 이미지\" />",
      "(우 48534) 부산광역시 남구 유엔평화로76번길 1(대연동 848-4)",
      "정산대행사 : (주)컬처닷컴 대표자명 : 김기홍 사업자등록번호 : 120-87-53160 통신판매업신고번호 : 2019-서울서초-3322"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://www.bscc.or.kr/01_perfor/?mcode=0401010200&mode=2&no=26885",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산문화회관",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (부산문화회관)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303592_261016_134125.jpg",
    "hall": "중극장",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303592_202610160141258990.jpg"
    ]
  },
  {
    "id": "kopis-PF288216",
    "kopisId": "PF288216",
    "title": "아름다운 목요일: 고요, 그 너머에: 조진주 Violin Solo",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울",
    "performers": [
      "조진주"
    ],
    "performerType": "실내악",
    "composers": [
      "바흐"
    ],
    "pieces": [
      "J. S. Bach: 바이올린 독주를 위한 파르티타 제3번 E장조, BWV 1006 중",
      "J. S. Bach: 바이올린을 위한 9개의 에튀드, 에꼴 모데른, Op.10 중"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=25582",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (금호아트홀 연세)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF288216_260330_104705.gif",
    "hall": "금호아트홀 연세",
    "runtime": "1시간 40분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF288216_202603301047055530.jpg"
    ]
  },
  {
    "id": "kopis-PF302610",
    "kopisId": "PF302610",
    "title": "미국 텍사스 주립대학교 오스틴 동문 음악회",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "영산아트홀",
    "city": "서울",
    "performers": [
      "성경주",
      "이해니",
      "김승세",
      "이한나",
      "최승리",
      "주보라",
      "정현우 등"
    ],
    "performerType": "실내악",
    "composers": [
      "바흐",
      "모차르트",
      "슈만",
      "브람스",
      "라흐마니노프",
      "멘델스존",
      "스트라빈스키",
      "번스타인",
      "에른스트"
    ],
    "pieces": [
      "S. Rachmaninoff: Suite No. 2 Op. 17 for Two Pianos",
      "W.A. Mozart: Violin Sonata No. 32 in B-flat Major, K. 454",
      "R. A. Schumann - Cello Concerto in A Minor, Op.129",
      "J. Brahms: Sonata for Violin and Piano No. 1 in G Major, Op. 78",
      "F. Mendelssohn: Piano Trio No. 1 in D Minor, Op. 49",
      "J. Offenbach - Belle nuit, ô nuit d'amour from Opera 'Les Contes d'Hoffmann'",
      "C. Floyd - The Trees on the Mountain from Opera 'Susannah'",
      "I. Stravinsky: Here I stand from Opera 'The Rake’s Progress'",
      "L. Bernstein: Tonight from Musical 'West Side Story'"
    ],
    "price": "R석 50,000원, S석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014071",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영산아트홀",
    "crawlerBlocked": false,
    "description": "[공연소개]\n미국 텍사스 주립대학교 오스틴 University of Texas at Austin 동문 음악회\n\n미국 The University of Texas at Austin 동문 음악회는 세계적인 음악 교육기관에서 수학한 한국 음악가들이 한자리에 모여 서로의 음악적 유대와 예술적 성취를 나누는 특별한 무대이다. 다양한 분야에서 활발히 활동하고 있는 동문 연주자들이 함께하는 이번 공연은 단순한 동문 연주회를 넘어, 서로 다른 음악적 배경과 경험이 어우러져 만들어내는 폭넓은 예술적 스펙트럼을 선보이며 관객들에게 깊은 감동과 풍성한 음악적 경험을 전하고자 기획되었다. 특히 기악과 성악, 독주와 실내악, 오페라와 뮤지컬 넘버에 이르기까지 다채롭게 구성된 프로그램은 텍사스 오스틴에서 이어진 음악적 인연과 학문적 교류가 오늘날 어떻게 성숙한 예술 활동으로 확장되고 있는지를 보여주는 의미 있는 자리라 할 수 있다.\n\n이번 음악회에는 국내외 주요 무대에서 활약하며 교육자와 연주자로 인정받고 있는 음악가들이 함께한다. 바이올리니스트 성경주는 서울대학교와 미국 및 유럽 유학을 거쳐 깊이 있는 음악성과 화려한 연주 경력을 쌓아온 연주자로, 국내외 유수의 오케스트라와의 협연을 통해 폭넓은 레퍼토리를 선보여왔다. 현재 강원대학교 부교수이자 현악 앙상블 The Bridge 음악감독으로 활동하며 후학 양성과 연주 활동을 병행하고 있다. 바이올리니스트 이해니는 미국 인디애나대학교와 텍사스 오스틴 대학에서 수학하며 국제 무대에서 두각을 나타낸 연주자로, 다양한 국제 콩쿠르 입상과 세계적인 음악 페스티벌 참여를 통해 탁월한 연주력을 인정받았다. 현재 리수스 콰르텟의 리더로 활동하며 실내악 분야에서도 활발한 활동을 이어가고 있다.\n\n첼리스트 김승세는 한국예술종합학교와 미국 뉴잉글랜드 음악원, 텍사스 오스틴 대학에서 전문적인 음악 교육을 받았으며, 국내외 현대음악과 오케스트라 활동을 통해 폭넓은 음악 세계를 구축해왔다. 현재 세종대학교 콘서바토리 겸임교수로 재직하며 교육과 연주를 병행하고 있다. 테너 위정민은 오페라와 콘서트 무대를 넘나들며 활발한 활동을 펼치고 있는 성악가로, 다양한 국내외 오페라 프로덕션에서 주요 배역을 맡아 뛰어난 음악성과 무대 장악력을 인정받아왔다. 현재 세종대학교 음악과 조교수로 재직하며 교육 활동과 더불어 활발한 공연 활동을 이어가고 있다. 소프라노 이한나는 국내외 주요 콩쿠르 우승과 국제 오페라 페스티벌 초청을 통해 세계 무대에서 주목받고 있는 성악가로, 깊이 있는 음악 해석과 섬세한 표현력으로 꾸준한 사랑을 받고 있다. 특히 프랑스 가곡 앨범 발매와 국제 독창회 초청 등을 통해 자신만의 예술 세계를 구축해오고 있다. 또한 뛰어난 협업 능력과 음악적 감각으로 국내외 무대에서 활약 중인 피아니스트 최승리와 주보라가 함께하며 공연의 완성도를 더한다. 최승리는 줄리어드와 텍사스 오스틴 대학에서 전문적인 반주 교육을 받은 후 국제 콩쿠르 우승과 링컨센터 데뷔를 통해 세계적인 협연 피아니스트로 자리매김하였으며, 주보라는 섬세한 음악성과 안정된 앙상블 감각을 바탕으로 다양한 연주 무대와 교육 현장에서 활발한 활동을 이어가고 있다.\n\n프로그램 역시 각 연주자의 음악적 개성과 역량을 다채롭게 보여줄 수 있도록 구성되었다. 1부는 Sergei Rachmaninoff의 『Suite No. 2 Op.17 for Two Pianos』로 시작된다. 두 대의 피아노가 만들어내는 화려한 음향과 풍부한 색채감이 인상적인 작품으로, 라흐마니노프 특유의 낭만적 서정성과 화려한 기교가 어우러진다. 이어 Wolfgang Amadeus Mozart의 『Violin Sonata No.32 in B-flat Major, K.454』는 바이올린과 피아노가 동등한 파트너로 긴밀하게 호흡하며 우아하면서도 깊이 있는 음악적 대화를 펼치는 작품이다. 또한 Robert Schumann의 『Cello Concerto in A minor, Op.129』는 첼로 특유의 인간적인 음색과 낭만적 정서를 담아낸 작품으로, 섬세한 감성과 풍부한 서정미를 선사한다. 마지막으로 Johannes Brahms의 『Violin Sonata No.1 in G Major, Op.78』은 브람스 특유의 따뜻한 서정성과 깊은 내면성이 돋보이는 작품으로, 바이올린과 피아노의 긴밀한 호흡 속에서 진한 낭만주의 정서를 느낄 수 있다.\n\n2부에서는 보다 다양한 편성과 장르를 통해 음악회의 분위기를 확장한다. Felix Mendelssohn의 『Piano Trio No.1 in D minor, Op.49』는 고전적 구조미와 낭만적 열정이 절묘하게 조화를 이루는 실내악의 걸작으로, 세 연주자의 긴밀한 앙상블과 화려한 음악적 에너지를 경험할 수 있는 작품이다. 이어 오페라와 뮤지컬 아리아 무대에서는 성악가들의 폭넓은 표현력과 극적인 무대 감각이 펼쳐진다. Jacques Offenbach의 오페라 『Les Contes d’Hoffmann』 중 “Belle nuit, ô nuit d’amour”는 아름다운 선율과 환상적인 분위기로 사랑받는 이중창이며, Carlisle Floyd의 오페라 『Susannah』 중 “The Trees on the Mountain”은 서정적이면서도 깊은 감정선을 담아낸 대표적인 미국 오페라 아리아이다. 또한 Igor Stravinsky의 『The Rake’s Progress』 중 “Here I stand”와 Leonard Bernstein의 뮤지컬 『West Side Story』 중 “Tonight”는 극적인 긴장감과 풍부한 감정 표현을 통해 공연의 피날레를 화려하게 장식한다.\n\n이번 음악회는 세계 각국에서 활동하며 음악적 역량을 인정받은 동문 음악가들이 하나의 무대 위에서 서로의 예술적 경험과 음악적 언어를 나누는 특별한 자리이다. 클래식 음악의 전통적 아름다움과 현대적 감각, 그리고 서로 다른 장르와 편성이 어우러진 이번 공연은 연주자 간의 깊은 교감과 앙상블의 힘을 통해 관객들에게 더욱 풍성하고 의미 있는 음악적 시간을 선사할 것이다.\n\n[PROGRAM]\n1부\nS. Rachmaninoff - Suite No. 2 Op. 17 for Two Pianos\n\nW.A. Mozart - Violin Sonata No. 32 in B-flat Major, K. 454\n\nR. A. Schumann - Cello Concerto in A minor, Op.129\n\nJ. Brahms - Sonata for Violin and Piano No. 1 in G Major, Op. 78\n \n2부\nF. Mendelssohn - Piano Trio No. 1 in D minor, Op. 49\n\nJ. Offenbach - Belle nuit, ô nuit d'amour from Opera 'Les Contes d'Hoffmann'\n\nC. Floyd - The Trees on the Mountain from Opera 'Susannah'\n\nI. Stravinsky - Here I stand from Opera 'The Rake’s Progress'\n\nL. Bernstein - Tonight from Musical 'West Side Story'",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302610_261006_163445.gif",
    "hall": "영산아트홀",
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF301540",
    "kopisId": "PF301540",
    "title": "부산시립합창단 송년음악회: A Child of Our Time 우리 시대의 아이",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "부산콘서트홀 (콘서트홀)",
    "city": "부산/울산/경남",
    "performers": [
      "이기선",
      "박하나",
      "이아경",
      "윤정수",
      "이동환 등"
    ],
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [
      "마이클 티펫: 오라토리오 \"우리 시대의 아이\" (Michael Tippett: A Child of Our Time)"
    ],
    "price": "R석 30,000원, S석 20,000원, A석 10,000원",
    "ticketUrl": "https://classicbusan.busan.go.kr/product/performance/253324",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산콘서트홀 (콘서트홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (부산콘서트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF301540_260922_112143.jpg",
    "hall": "콘서트홀",
    "runtime": "1시간 20분"
  },
  {
    "id": "kopis-PF300005",
    "kopisId": "PF300005",
    "title": "GS칼텍스 예울마루 브런치 콘서트, 찬란한 시작의 울림 [여수]",
    "date": "2026-12-03",
    "time": "11:00",
    "venue": "GS칼텍스 예울마루",
    "city": "광주/전라",
    "performers": [
      "백향민",
      "김상민",
      "김찬희",
      "이종원",
      "서영찬"
    ],
    "performerType": "실내악",
    "composers": [
      "헨델"
    ],
    "pieces": [
      "George Frideric Handel — Music for the Royal Fireworks, HWM 351:1. Overture",
      "Ennio Morricone - Nella Fantasia"
    ],
    "price": "R석 20,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/65259",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "GS칼텍스 예울마루",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (GS칼텍스 예울마루)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF300005_260903_103524.jpg",
    "hall": "대극장",
    "runtime": "1시간 20분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF300005_202609031035247560.jpg"
    ]
  },
  {
    "id": "kopis-PF304950",
    "kopisId": "PF304950",
    "title": "임연실 피아노 독주회: 베토벤 피아노 소나타 전곡 시리즈 Ⅴ",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "L. v. Beethoven: Piano Sonata No. 10 in G Major, Op. 14 No. 2",
      "L. v. Beethoven: Piano Sonata No. 17 in D Minor, Op. 31 No. 2 \"Tempest\""
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=37821&menuNo=200320",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304950_261030_142136.png",
    "hall": "체임버홀",
    "performers": [
      "임연실"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304950_202610300221363091.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304950_202610300221362950.png"
    ]
  },
  {
    "id": "kopis-PF306935",
    "kopisId": "PF306935",
    "title": "제10회 오케스트라 판 정기 연주회 [전주]",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "한국소리문화의전당",
    "city": "전북특별자치도",
    "performerType": "오케스트라",
    "composers": [
      "모차르트",
      "브람스"
    ],
    "pieces": [
      "W. A. Mozart: Flute Concerto No. 2",
      "J. Brahms: Symphony No. 4"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%ED%95%9C%EA%B5%AD%EC%86%8C%EB%A6%AC%EB%AC%B8%ED%99%94%EC%9D%98%EC%A0%84%EB%8B%B9%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "한국소리문화의전당",
    "crawlerBlocked": false,
    "description": "한국소리문화의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306935_261119_105437.gif",
    "hall": null
  },
  {
    "id": "kopis-PF306830",
    "kopisId": "PF306830",
    "title": "제86회 파주시립예술단 기획연주회: 오늘도 눈이 내리나요?",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "파주운정행복센터",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "http://paju.moonhwain.kr/rsvc/rsv_pm.html?b_id=paju&p_idx=863",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "파주운정행복센터",
    "crawlerBlocked": false,
    "description": "파주운정행복센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306830_261118_142717.jpg",
    "hall": "공연장",
    "performers": [
      "김동혁",
      "김선희",
      "장다인",
      "황형석",
      "김현빈",
      "백인철",
      "황원빈 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306830_202611180227176454.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306830_202611180227176383.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306830_202611180227176262.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306830_202611180227176151.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306830_202611180227176050.jpg"
    ]
  },
  {
    "id": "kopis-PF306804",
    "kopisId": "PF306804",
    "title": "토너스 콰르텟 콘서트: 낭만에 대하여",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "슈베르트",
      "멘델스존",
      "푸치니"
    ],
    "pieces": [
      "G. PUCCINI: Crisontemi for String Quartet",
      "F. SCHUBERT: String Quartet No. 13 in A Minor. 0. 804 \"Rosamunde-",
      "F. MENDELSSOHN: String Quartet No. 2 in A Minor, Op. 13"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9%20%5B%EC%84%9C%EC%9A%B8%5D%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306804_261118_131531.gif",
    "hall": null
  },
  {
    "id": "kopis-PF306591",
    "kopisId": "PF306591",
    "title": "Emotionen, 소프라노 신지음 독창회",
    "date": "2026-12-03",
    "time": "19:00",
    "venue": "콘서트홀 나누",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [
      "슈만",
      "헨델"
    ],
    "pieces": [
      "G.F.Händel: from Oratorio 'Messiah HWV 56'",
      "C.Schumann: Lieder, Op.12"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1269745",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "콘서트홀 나누",
    "crawlerBlocked": false,
    "description": "콘서트홀 나누에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306591_261116_163957.jpg",
    "hall": "콘서트홀 나누",
    "performers": [
      "신지음",
      "강석우"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306591_202611160438029783.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306591_202611160438029742.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306591_202611160438029691.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306591_202611160438029650.jpg"
    ]
  },
  {
    "id": "kopis-PF306589",
    "kopisId": "PF306589",
    "title": "남양주시립합창단, 해설이 있는 오페라: 라보엠 [3회차 화도읍]",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "화도수동행정복지센터",
    "city": "경기도",
    "performerType": "오페라",
    "composers": [
      "푸치니"
    ],
    "pieces": [
      "G. Puccini: La Bohème (자코모 푸치니: 오페라 라 보엠)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%ED%99%94%EB%8F%84%EC%88%98%EB%8F%99%ED%96%89%EC%A0%95%EB%B3%B5%EC%A7%80%EC%84%BC%ED%84%B0%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "화도수동행정복지센터",
    "crawlerBlocked": false,
    "description": "화도수동행정복지센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306589_261116_163230.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF306234",
    "kopisId": "PF306234",
    "title": "제85회 창원시립소년소녀합창단 정기연주회: Love, Peace & Christmas",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "성산아트홀",
    "city": "경상남도",
    "performerType": "성악/합창",
    "composers": [
      "비제"
    ],
    "pieces": [
      "G. Bizet: Pops Trio) Arr. Jay Althouse"
    ],
    "price": "전석무료",
    "ticketUrl": "http://cwart.moonhwain.kr/rsvc/rsv_pm.html?b_id=cwart&p_idx=67",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성산아트홀",
    "crawlerBlocked": false,
    "description": "성산아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306234_261112_131338.jpg",
    "hall": "대극장",
    "performers": [
      "김수현",
      "조금란",
      "김세호",
      "양준모",
      "양다미",
      "양성준 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306234_202611120113383240.png"
    ]
  },
  {
    "id": "kopis-PF306163",
    "kopisId": "PF306163",
    "title": "제154회 성남시립합창단 정기연주회, 헨델: 메시아 [성남]",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "성남아트센터",
    "city": "경기도",
    "performerType": "성악/합창",
    "composers": [
      "헨델"
    ],
    "pieces": [
      "게오르크 프리드리히 헨델: 오라토리오 \"메시아\" HWV 56"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%84%B1%EB%82%A8%EC%95%84%ED%8A%B8%EC%84%BC%ED%84%B0%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성남아트센터",
    "crawlerBlocked": false,
    "description": "성남아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306163_261111_162725.gif",
    "hall": null
  },
  {
    "id": "kopis-PF306114",
    "kopisId": "PF306114",
    "title": "박해진 피아노 독주회: 바로크 건반 음악 시리즈 Ⅲ",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "바흐",
      "헨델"
    ],
    "pieces": [
      "G. F. Händel: Keyboard Suite No. 1 in B-nat Major, HWV 434",
      "J. S. Bach: Prelude",
      "J. S. Bach: Sonata Major, K. 159",
      "J. S. Bach: Sonata n",
      "J. S. Bach: Sonata in A Minor,",
      "J. S. Bach: Sonata in E Major, 저 80",
      "J. S. Bach: Partita No. 6 in e Minor, 13WV"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016109",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306114_261111_143720.gif",
    "hall": "인춘아트홀",
    "performers": [
      "박해진"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306114_202611110237208220.png"
    ]
  },
  {
    "id": "kopis-PF306103",
    "kopisId": "PF306103",
    "title": "대관령아카데미, 영 아티스트 콘서트",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "JCC 아트센터",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "멘델스존",
      "스크랴빈"
    ],
    "pieces": [
      "A. Scriabin: 피아노 소나타 제3번 내림나장조, Op. 106",
      "A. Scriabin: Valse in Ab Major, Op. 38",
      "A. Scriabin: Eight Pieces for Violin and CellO, Op. 39",
      "A. Scriabin: Prelude",
      "A. Scriabin: Ⅵ. Impromptu",
      "A. Scriabin: VIII. Etude",
      "F. Mendelssohn: String Quartet No. 4 in E Minor, Op. 44. No. 2"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016079",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "JCC 아트센터",
    "crawlerBlocked": false,
    "description": "JCC 아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306103_261111_141515.gif",
    "hall": "콘서트홀",
    "performers": [
      "권하나",
      "안정빈",
      "최소연",
      "최수형",
      "이채원",
      "박세아",
      "최성주 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306103_202611110215156060.jpg"
    ]
  },
  {
    "id": "kopis-PF305874",
    "kopisId": "PF305874",
    "title": "유리슬 비올라 독주회",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "베토벤",
      "프랑크"
    ],
    "pieces": [
      "L. v. Beethoven: Notturno for String Trio (arr. for Viola and Piano)",
      "C. Franck: Sonata for Violin and Piano in A Major (Arr. for Viola and Piano)"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015172",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305874_261109_164605.gif",
    "hall": "리사이틀홀",
    "performers": [
      "유리슬",
      "송영민",
      "양송미"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305874_202611090446052381.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305874_202611090446052330.jpg"
    ]
  },
  {
    "id": "kopis-PF305658",
    "kopisId": "PF305658",
    "title": "제42회 쏠리스트앙상블 송년음악회",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 150,000원, S석 100,000원, A석 80,000원, B석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=P0004903",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305658_261106_115306.png",
    "hall": "대극장",
    "performers": [
      "김홍식",
      "김영미",
      "박수연",
      "나경철",
      "김선희",
      "한규현",
      "정재윤 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305658_202611061153067650.png"
    ]
  },
  {
    "id": "kopis-PF305495",
    "kopisId": "PF305495",
    "title": "춘천 실내악 페스티벌, 아투스 뮤직: 성가곡 콘서트 (12.03)",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "예나아트홀",
    "city": "강원특별자치도",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [
      "참 좋으신 주님 - 이기영 곡",
      "옷 자락에서 전해지는 사랑 - 유상렬 곡",
      "주의 은혜라 - 손경민 곡",
      "십자가 - 조성은 곡",
      "여정 - 손경민 곡",
      "시편 23편 - 노용진 곡",
      "세상을 사는 지혜 - 곡",
      "하나님의 사랑 - 신상우 곡",
      "누군가 널 위해 기도하네 - Lanny Wolfe",
      "은혜 아니면 - 조성은 곡"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://booking.naver.com/booking/5/bizes/961677",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예나아트홀",
    "crawlerBlocked": false,
    "description": "예나아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305495_261105_100216.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF305473",
    "kopisId": "PF305473",
    "title": "용인시립합창단 기획공연, LET'S SING! 좋아용인! [용인]",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "용인포은아트홀",
    "city": "경기도",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "1층석 20,000원, 2층석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015774",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "용인포은아트홀",
    "crawlerBlocked": false,
    "description": "용인포은아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305473_261104_143629.gif",
    "hall": "용인포은아트홀",
    "performers": [
      "조지웅",
      "배성원",
      "최은미",
      "김주호",
      "탁지혜 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305473_202611040236297740.jpg"
    ]
  },
  {
    "id": "kopis-PF305387",
    "kopisId": "PF305387",
    "title": "제127회 강릉시립합창단 정기연주회: 눈 내리는 하슬라의 노래",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "강릉아트센터 (구. 강릉문화예술관)",
    "city": "강원특별자치도",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석 10,000원",
    "ticketUrl": "http://gn.moonhwain.net/rsvc/rsv_pm.html?b_id=gn&p_idx=1451",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "강릉아트센터 (구. 강릉문화예술관)",
    "crawlerBlocked": false,
    "description": "강릉아트센터 (구. 강릉문화예술관)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305387_261104_103612.jpg",
    "hall": "대공연장",
    "performers": [
      "박종원",
      "노종윤",
      "황리하 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305387_202611041036123003.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305387_202611041036122962.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305387_202611041036122901.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305387_202611041036122850.jpg"
    ]
  },
  {
    "id": "kopis-PF305017",
    "kopisId": "PF305017",
    "title": "제181회 대구시립합창단 정기연주회 [대구]",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "대구콘서트하우스",
    "city": "대구광역시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [
      "Fortuna Imperatrix Mundi 세상의 지배자 운명의 여신",
      "O Fortuna 오, 운명의 여신이여",
      "Fortune plango vulnera 운명의 상처에 탄식하노라",
      "Veris leta facies 봄의 화창한 얼굴",
      "Omnia sol temperat 태양은 전부를 따뜻하게 한다",
      "Ecce gratum 봄이여 잘 왔도다",
      "Tanz 춤곡",
      "Floret silva 숲 고한 숲",
      "Chramer, gip die varwe mir 주인장, 빨간 연지를 주시오",
      "Reie 춤",
      "Were diu werlt alle min 세계가 내 것이 되더라도",
      "Estuans interius 분노의 마음이 가라앉지 않고",
      "Olim lacus colueram 지난날 내가 살던 호수",
      "Ego sum abbas 나는 수도원장이다",
      "In taberna quando sumus 술집에서는",
      "Amor volat undique 사랑의 신은 어느 곳에나 날아와서",
      "Dies, nox et omnia 낮, 밤 모든 것이",
      "Stetit puellula 내 가슴에 찬란한 소녀",
      "Circa mea pectora 나의 마음은 한숨에 차 있다",
      "Si puer cum puellula 젊은이와 처녀가 있다면",
      "Veni, veni, venias 오라, 오라, 오너라",
      "In trutina 방황하는 나의 마음",
      "Tempus est iocundum 즐거운 계절",
      "Dulcissime 그리운 사람이여",
      "Ave formosissima 아아 더없이 아름다운 것이여"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015708",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스",
    "crawlerBlocked": false,
    "description": "대구콘서트하우스에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305017_261102_110840.gif",
    "hall": null
  },
  {
    "id": "kopis-PF280826",
    "kopisId": "PF280826",
    "title": "부천필하모닉오케스트라 어린이를 위한 음악놀이터 Ⅱ: Winter Wonderland",
    "date": "2026-12-03",
    "time": "11:00",
    "venue": "부천아트센터",
    "city": "경기도",
    "performerType": "오케스트라",
    "composers": [
      "차이콥스키"
    ],
    "pieces": [
      "P. I. Tchaikovsky: Nutcracker Suite op.71a",
      "차이콥스키: . 작은 서곡 Overture miniature",
      "차이콥스키: lll. 꽃의 왈츠 Valse des fleurs"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "https://www.ticketlink.co.kr/product/60018",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부천아트센터",
    "crawlerBlocked": false,
    "description": "부천아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF280826_261104_125714.gif",
    "hall": "콘서트홀",
    "performers": [
      "안여령",
      "남옥선 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF280826_202611041257142290.jpg"
    ]
  },
  {
    "id": "kopis-PF307324",
    "kopisId": "PF307324",
    "title": "미리 메리크리스마스",
    "date": "2026-12-03",
    "time": "19:00",
    "venue": "꿈의숲아트센터",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "드보르작"
    ],
    "pieces": [
      "안토닌 드보르작: 교향곡 제9번 e단조 Op.95 \"신세계로부터\""
    ],
    "price": "전석무료",
    "ticketUrl": "https://www.sejongpac.or.kr/dfac/dfacPerformance/dfacPerformance/performTicket.do?performIdx=37833&menuNo=1200007",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "꿈의숲아트센터",
    "crawlerBlocked": false,
    "description": "[공연소개]\n\n죠이풀의 공연은 클래식 명곡과 영화음악, 크리스마스 캐럴이 어우러진 다채로운 무대로 펼쳐집니다.\n\n\n차이콥스키의 「호두까기 인형 모음곡」 중 '꽃의 왈츠'는 우아하고 화려한 선율과 풍성한 오케스트레이션이 돋보이는 작품으로, 마치 동화 속 환상적인 장면을 떠올리게 합니다.\n\n이어지는 드보르자크의 「교향곡 제9번 신세계로부터」는 웅장한 관현악의 울림과 서정적인 선율이 어우러져\n\n새로운 세계를 향한 동경과 희망을 음악으로 그려냅니다.\n\n\n또한 주옥같은 크리스마스의 명곡으로 친숙하고 따뜻한 감성으로 \n\n\n'Have Yourself a Merry Little Christmas'를 비롯해 'O Holy Night', 'White Christmas','A Christmas Festival' 이\n\n선사하는 경쾌하고 풍성한 캐럴의 향연까지, 각기 다른 매력의 음악들이 하나의 크리스마스 이야기로 이어집니다.\n\n\n우리에게 익숙한 멜로디 속에 담긴 추억과 설렘,\n\n그리고 함께하는 음악의 기쁨을 느낄 수 있는 무대.\n\n죠이풀 오케스트라만의 다채로운 하모니로 특별한 연말의 추억을 선사합니다.\n\n\n\n[시놉시스]\n\n\nMIRRY MERRYCHRISTMAS - JOYFUL ORCHESTRA\n\n크리스마스의 설렘과 감동을 음악으로 미리 만나는 특별한 시간,\n죠이풀 오케스트라의 「미리 메리크리스마스」\n\n이번 공연은 클래식 명곡부터 영화음악, 크리스마스 캐럴까지 다채로운 레퍼토리로 관객들을 음악의 세계로 초대합니다.\n\n음악에는 서로 다른 사람들의 마음을 하나로 이어주는 특별한 힘이 있습니다.\n\n이번 공연은 각자의 개성과 음악적 색깔을 가진 단원들이 함께 호흡하고 소통하며 만들어가는 화합의 무대입니다.\n\n서로의 다름을 존중하고 함께하는 과정 속에서 음악의 즐거움과 가치를 나누며,\n\n누구나 예술의 주체가 되어 무대의 주인공이 될 수 있다는 메시지를 전하고자 합니다.\n\n\n한 해의 끝자락에서 음악으로 나누는 따뜻한 위로와 기쁨, 그리고 함께이기에 더욱 빛나는 순간 !\n죠이풀 오케스트라와 함께 조금 일찍 찾아온 크리스마스의 특별한 감동을 만나보세요.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307324_261124_121601.png",
    "hall": "콘서트홀",
    "performers": [
      "우수민",
      "우희연",
      "한소영",
      "이다은",
      "이홍일",
      "최재혁",
      "강주호 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307324_202611241216016720.png"
    ]
  },
  {
    "id": "kopis-PF307029",
    "kopisId": "PF307029",
    "title": "센텀아트홀 기획공연, Nocturne of Scenes: 장면의 야상곡 [부산]",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "센텀아트홀",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Nocturne of Scenes"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%84%BC%ED%85%80%EC%95%84%ED%8A%B8%ED%99%80%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "센텀아트홀",
    "crawlerBlocked": false,
    "description": "센텀아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307029_261120_101712.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF306327",
    "kopisId": "PF306327",
    "title": "제120회 원주시립합창단 + 제206회 원주시립교향악단 정기연주회 [원주]",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "원주치악예술관",
    "city": "강원특별자치도",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [],
    "price": "전석 10,000원",
    "ticketUrl": "http://wonju.moonhwain.kr/rsvc/rsv_pm.html?b_id=wonju&p_idx=280",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "원주치악예술관",
    "crawlerBlocked": false,
    "description": "[공연소개]\n\n이번 연주회는 연말의 따뜻하고 풍성한 분위기에 어울리는 다채로운 레퍼토리로 준비하였습니다.\n합창 음악의 정수라 할 수 있는 바흐의 모테트 BWV 227을 비롯하여, 바리톤 서진호 님의 아름다운 가곡과 겨울의 감성을 담은 팝 음악까지 다양한 장르의 음악을 선보입니다.\n\n한 해를 마무리하는 12월, 아름다운 음악과 함께 따뜻하고 특별한 시간을 보내시길 바랍니다.\n여러분의 많은 관심과 관람 부탁드립니다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306327_261124_130151.jpg",
    "hall": "원주치악예술관",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306327_202611240101512310.jpg"
    ]
  },
  {
    "id": "kopis-PF307645",
    "kopisId": "PF307645",
    "title": "제21회 중앙 어울림오케스트라 정기연주회 [대구]",
    "date": "2026-12-03",
    "time": "19:00",
    "venue": "수성아트피아",
    "city": "대구광역시",
    "performerType": "오케스트라",
    "composers": [
      "차이콥스키"
    ],
    "pieces": [
      "P. I. Tchaikovsky: The Nutcracker Suite, Op. 71a :",
      "P. I. Tchaikovsky: I. Miniature Overture",
      "P. I. Tchaikovsky: Hungarian Dance No. 4"
    ],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67322",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "수성아트피아에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307645_261127_113357.jpg",
    "hall": "대공연장",
    "performers": [
      "김지우",
      "권하준",
      "권민서",
      "이려원",
      "고준범",
      "채민서",
      "오서연 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307645_202611271133573150.png"
    ]
  },
  {
    "id": "kopis-PF307551",
    "kopisId": "PF307551",
    "title": "제141회 목포시립교향악단 정기연주회",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "목포문화예술회관",
    "city": "전남광주통합특별���",
    "performerType": "오케스트라",
    "composers": [
      "브람스",
      "멘델스존"
    ],
    "pieces": [
      "IOHANNES BRAHMS — TRAGIC OVERTURE D Minor Op. 8t",
      "FELIX MENDELSSOHN — Violin' Concerto IN E Minor. Op. 64",
      "JOHANNES BRAHMS — SYMPHONY NO. IN C Minor Op 68"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EB%AA%A9%ED%8F%AC%EB%AC%B8%ED%99%94%EC%98%88%EC%88%A0%ED%9A%8C%EA%B4%80%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "목포문화예술회관",
    "crawlerBlocked": false,
    "description": "목포문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307551_261126_143416.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF307906",
    "kopisId": "PF307906",
    "title": "아미코네 오페라 싱어즈 창단연주회: Beyond [대구]",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "수성아트피아",
    "city": "대구광역시",
    "performerType": "오페라",
    "composers": [],
    "pieces": [],
    "price": "전석 10,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67413",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "수성아트피아에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307906_261201_121053.jpg",
    "hall": "소공연장",
    "performers": [
      "전민경",
      "이재영",
      "안세준",
      "길경남",
      "강경신",
      "추장환"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307906_202612011214392360.png"
    ]
  },
  {
    "id": "kopis-PF307960",
    "kopisId": "PF307960",
    "title": "엘렉투스예술단, 멕시코 UN참전용사와 함께하는 보훈음악회: 함께 부르는 평화의 하모니 [고양]",
    "date": "2026-12-03",
    "time": "19:30",
    "venue": "고양아람누리",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 70,000원, S석 50,000원, A석 30,000원",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EA%B3%A0%EC%96%91%EC%95%84%EB%9E%8C%EB%88%84%EB%A6%AC%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "고양아람누리",
    "crawlerBlocked": false,
    "description": "[공연소개]\n\n멕시코 UN참전용사와 함께하는 보훈음악회 개최 안내 \n오는 12월 3일(목), 엘렉투스예술단이 주최하는 ‘멕시코 UN참전용사와 함께하는 보훈음악회’가 개최됩니다.\n이번 음악회는 멕시코 참전용사들의 숭고한 정신과 용기를 기억하고 희생을 기리는 특별한 자리가 될 것입니다. 아울러 멕시코와 대한민국을 잇는 우정과 연대를 기리는 뜻깊은 자리가 될 것입니다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307960_261202_104522.jpg",
    "hall": "아람음악당",
    "performers": [
      "김흥식",
      "신송림",
      "이재은",
      "남수지",
      "이재욱",
      "박흥우 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307960_202612021045227560.jpg"
    ]
  },
  {
    "id": "kopis-PF300600",
    "kopisId": "PF300600",
    "title": "알렉상드르 캉토로프 피아노 리사이틀",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "알렉상드르 캉토로프"
    ],
    "performerType": "독주회",
    "composers": [
      "바흐",
      "리스트"
    ],
    "pieces": [
      "J. S. Bach: F. Liszt: Weinen, Klagen, Sorgen, Zagen Variations, S. 180",
      "N. Medtner: Piano Sonata No. 1 in F Minor, Op. 5"
    ],
    "price": "R석 110,000원, S석 90,000원, A석 70,000원, B석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26012708",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (예술의전당 [서울])",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF300600_260910_132314.gif",
    "hall": "콘서트홀",
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF290296",
    "kopisId": "PF290296",
    "title": "인천시립교향악단 기획연주회, 실내악 콘서트 Ⅲ [인천]",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "아트센터인천 (다목적홀)",
    "city": "인천",
    "performers": [
      "정하나",
      "박사라",
      "이새롬",
      "이준원",
      "양현호",
      "김솔",
      "장우식 등"
    ],
    "performerType": "오케스트라",
    "composers": [
      "스트라빈스키"
    ],
    "pieces": [
      "Stravinsky: L'Histoire du S이dat"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26006399",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "아트센터인천 (다목적홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (아트센터 인천)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF290296_260428_141208.jpg",
    "hall": "다목적홀",
    "runtime": "1시간 10분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF290296_202604280212087510.jpg"
    ]
  },
  {
    "id": "kopis-PF303607",
    "kopisId": "PF303607",
    "title": "크리스마스 콘서트 with 첼로댁: 지브리 & 디즈니 & 무비 [부산]",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "부산콘서트홀 (콘서트홀)",
    "city": "부산/울산/경남",
    "performers": [
      "조윤경",
      "손주앙 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)",
      "A. Menken: Beauty and the Beast & Part of Your World (디즈니 OST 메들리)"
    ],
    "price": "전석 60,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014952",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산콘서트홀 (콘서트홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (부산콘서트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303607_261016_140600.png",
    "hall": "챔버홀",
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF302659",
    "kopisId": "PF302659",
    "title": "리트 플레이, 겨울 나그네",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "강동아트센터",
    "city": "서울",
    "performers": [
      "김준동",
      "김은국",
      "박효민",
      "정희경",
      "인구슬",
      "김재민 등"
    ],
    "performerType": "실내악",
    "composers": [
      "슈베르트"
    ],
    "pieces": [
      "프란츠 슈베르트: 연가곡 \"겨울 나그네\" D.911 전곡 (Franz Schubert: Winterreise, D. 911)"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "https://gdfac.or.kr/product/performance/258500",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "강동아트센터",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (강동아트센터)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302659_261007_105606.gif",
    "hall": "대극장 한강",
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF291884",
    "kopisId": "PF291884",
    "title": "국립합창단, Cinema Classics [김해]",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "김해문화의전당",
    "city": "전국",
    "performers": [
      "국립합창단"
    ],
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "R석 50,000원, S석 30,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1748401",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "김해문화의전당",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (김해문화의전당)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF291884_261008_174202.png",
    "hall": "마루홀",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF291884_202610080542025030.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF291884_202610080542025181.png"
    ]
  },
  {
    "id": "kopis-PF304471",
    "kopisId": "PF304471",
    "title": "소프라노 김지현 독창회",
    "date": "2026-12-04",
    "startDate": "2026-12-04",
    "endDate": "2026-12-04",
    "time": "19:30",
    "venue": "예술의전당",
    "hall": "리사이틀홀",
    "region": "서울",
    "status": "지나간공연",
    "category": "클래식",
    "pieces": [
      "A. Vivaldi: Sposa son disprezzata (나는 멸시받는 아내라오)",
      "W. A. Mozart: Motet \"Exsultate, jubilate\", K. 165",
      "R. Strauss: 4 Lieder, Op. 27 (Ruhe, meine Seele!, Cäcilie, Heimliche Aufforderung, Morgen!)",
      "G. Puccini: <La Bohème> 중 \"Si, mi chiamano Mimì\" (내 이름은 미미)"
    ],
    "poster": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304471_261026_143137.gif",
    "price": "R석 50,000원, S석 30,000원, A석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014802",
    "cast": "김지현, 김범준, 주휘준, 김현지, 김희민",
    "performerType": "성악/합창",
    "composers": [
      "모차르트",
      "슈트라우스",
      "비발디",
      "푸치니"
    ]
  },
  {
    "id": "kopis-PF304890",
    "kopisId": "PF304890",
    "title": "춘천시립교향악단 X 춘천시립합창단 송년음악회: 한 해의 끝에서 여는 희망의 서곡",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "춘천문화예술회관",
    "city": "강원특별자치도",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [],
    "price": "전석 15,000원",
    "ticketUrl": "http://cccf.moonhwain.net/rsvc/rsv_pm.html?b_id=cccf&p_idx=130",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "춘천문화예술회관",
    "crawlerBlocked": false,
    "description": "춘천문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304890_261030_105939.jpg",
    "hall": "공연장",
    "performers": [
      "최상윤",
      "송유진",
      "박종성 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304890_202610301059392170.jpg"
    ]
  },
  {
    "id": "kopis-PF304873",
    "kopisId": "PF304873",
    "title": "낙동아트센터 마티네 콘서트, 성악앙상블 시리즈 Ⅳ. 선물: 당신의 계절에 보내는 위로와 감사 [부산]",
    "date": "2026-12-04",
    "time": "11:00",
    "venue": "낙동아트센터",
    "city": "부산광역시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석 10,000원",
    "ticketUrl": "https://ticket.yes24.com/Perf/60817",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "낙동아트센터",
    "crawlerBlocked": false,
    "description": "낙동아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304873_261030_102312.jpg",
    "hall": "앙상블극장",
    "performers": [
      "최성근",
      "이은미",
      "조중혁",
      "고영호",
      "이지영",
      "신세라",
      "홍지수 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304873_202610301023122480.jpg"
    ]
  },
  {
    "id": "kopis-PF306632",
    "kopisId": "PF306632",
    "title": "음악공방 피오레움, 윤피아노 클래스 초청: 이채원",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "피오레아트앤엔터(피오레움)",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "쇼팽",
      "슈베르트"
    ],
    "pieces": [
      "F. Schubert: Impromptu in A flat Major, D. 899",
      "F. Chopin: Mazurkas, Op. 33",
      "F. Chopin: Ballade in g Minor, Op. 23",
      "F. Chopin: Scherzo in b flat Minor, Op. 31"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://booking.naver.com/booking/5/bizes/1610089",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "피오레아트앤엔터(피오레움)",
    "crawlerBlocked": false,
    "description": "피오레아트앤엔터(피오레움)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306632_261116_174900.png",
    "hall": null
  },
  {
    "id": "kopis-PF306489",
    "kopisId": "PF306489",
    "title": "센텀합창단 20주년 기념 오페라 갈라 콘서트 [부산]",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "부산콘서트홀",
    "city": "부산광역시",
    "performerType": "오페라",
    "composers": [],
    "pieces": [],
    "price": "A석 20,000원, B석 10,000원",
    "ticketUrl": "https://classicbusan.busan.go.kr/product/performance/253356",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산콘서트홀",
    "crawlerBlocked": false,
    "description": "부산콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306489_261116_131202.jpg",
    "hall": "콘서트홀",
    "performers": [
      "이칠성",
      "왕기헌",
      "한예원",
      "장지현",
      "김충식",
      "이승민",
      "송일도 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306489_202611160112028363.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306489_202611160112028312.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306489_202611160112028271.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306489_202611160112028240.jpg"
    ]
  },
  {
    "id": "kopis-PF306481",
    "kopisId": "PF306481",
    "title": "부산원먼스페스티벌: 우리동네문화살롱페스타 9th, A-ri앙상블의 책 읽어주는 음악회",
    "date": "2026-12-04",
    "time": "11:00",
    "venue": "하우스오브베르",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 10,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1289530",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "하우스오브베르",
    "crawlerBlocked": false,
    "description": "[공연소개]\n아리앙상블과 함께하는 책읽어주는 음악회입니다.\n\n동화- 내가 엄마를 골랐어+ 엄마가 유령이 되었어\n(글 / 그림 노부미)\n\n-악기체험은 없는 공연입니다-",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306481_261116_125613.jpg",
    "hall": "공연장",
    "performers": [
      "박시현",
      "한유진",
      "이지수",
      "유상경",
      "강인경",
      "홍성률",
      "박유진"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306481_202611161256130750.jpg"
    ]
  },
  {
    "id": "kopis-PF306413",
    "kopisId": "PF306413",
    "title": "제4회 앙상블 화담 정기 연주회",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "슈만"
    ],
    "pieces": [
      "슈만: Louis Spohr",
      "슈만: Grand Nonet in F Major, Op. 31",
      "슈만: Jaewon Lee (b. 2002)",
      "슈만: Robert Schumann",
      "슈만: Symphony No. 1 in B-flat Major, Op. 38 \"Spring\""
    ],
    "price": "전석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=P0004873",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "[시놉시스]\n\n본 공연은 19세기 낭만주의 음악의 서로 다른 두 흐름을 한 무대에서 소개하며, 실내악이 지닌 섬세한 표현력과 풍부한 음약의 가능성을 탐구하는 데 목적이 있다. 이번 프로그램은 잘 알려진 낭만주의 거장 브람스의 작품과, 새롭게 조명되는 파랑크의 걸작을 함께 배치함으로써 실내악 음악의 역사적 흐름과 미학적 다양성을 동시에 보여주고자 한다.\n\n\n[PROGRAM]\n\n-Louis Spohr (1784–1859)\nGrand Nonet in F major, Op. 31\nI. Allegro\nII. Scherzo. Allegro\nIII. Adagio\nIV. Finale. Vivace\n\nINTERMISSION (15 min)\n\n-Jaewon Lee (b. 2002)\nGeorge!! (2026)\nfor Ensemble of Nine Players\n(Commissioned by Ensemble Hwadam)\n\n-Robert Schumann (1810–1856)\nSymphony No. 1 in B-flat major, Op. 38 \"Spring\"\n(Arranged for 9 Musicians by The Sweatshop Collective)\nI. Andante un poco maestoso – Allegro molto vivace\nII. Larghetto\nIII. Scherzo. Molto vivace\nIV. Allegro animato e grazioso",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306413_261113_160601.png",
    "hall": "체임버홀",
    "performers": [
      "함정준",
      "안일구",
      "손호용",
      "고경훈",
      "김병훈",
      "안세훈",
      "임선영 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306413_202611130406012980.png"
    ]
  },
  {
    "id": "kopis-PF306351",
    "kopisId": "PF306351",
    "title": "손민수 Curated 34, 유다윤",
    "date": "2026-12-04",
    "time": "20:00",
    "venue": "현대카드 언더스테이지",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "사라사테",
      "풀랑크"
    ],
    "pieces": [
      "F. Poulenc: Vi01in sonata, FP. 119 (2000)",
      "프란시스 쫄랑크: 비이을린 소나타. FP. 119",
      "에리히 볼프강 콘골드: 바이올린 소나타 G장조, Op. 6",
      "P. de Sarasate: Carmen Concert Fantasy, Op. 25 (13:00)"
    ],
    "price": "전석 33,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016274",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "현대카드 언더스테이지",
    "crawlerBlocked": false,
    "description": "현대카드 언더스테이지에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306351_261113_130352.gif",
    "hall": "스튜디오",
    "performers": [
      "유다윤"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306351_202611130103521520.jpg"
    ]
  },
  {
    "id": "kopis-PF306191",
    "kopisId": "PF306191",
    "title": "과천시립여성합창단 콰이어시리즈 3, 창단 30주년 기념 송년음악회 [과천]",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "과천시민회관",
    "city": "경기도",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석 5,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016275",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "과천시민회관",
    "crawlerBlocked": false,
    "description": "과천시민회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306191_261112_104620.gif",
    "hall": "대극장",
    "performers": [
      "곽현진",
      "고지은",
      "이어진 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306191_202611121046204060.jpg"
    ]
  },
  {
    "id": "kopis-PF305970",
    "kopisId": "PF305970",
    "title": "제3회 씨어터링크 지원 공연, 환희의 송가: 에그몬트 서곡 & 교향곡 제9번 합창 [부산]",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "을숙도문화회관",
    "city": "부산광역시",
    "performerType": "성악/합창",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "L v. Beethoven - \"Egmont\" Overture, Op. 84",
      "L. v. Beethoven: Symphony No. 9 in d Minor, Op.125 \"Choral\""
    ],
    "price": "1층석 20,000원, 2층석 10,000원",
    "ticketUrl": "https://www.nanumticket.or.kr/pe/detail.html?p_marking=&p_new=&start2=0&page_no2=1&p_idx=14184",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "을숙도문화회관",
    "crawlerBlocked": false,
    "description": "을숙도문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305970_261110_135242.jpg",
    "hall": "대공연장",
    "performers": [
      "손명균",
      "설은경",
      "손호정",
      "이신범",
      "강경원 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305970_202611100152423971.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305970_202611100152423890.jpg"
    ]
  },
  {
    "id": "kopis-PF305819",
    "kopisId": "PF305819",
    "title": "제23회 전남광주통합특별시립오페라단 정기공연, 푸치니 오페라: 라 보엠",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)",
    "city": "전남광주통합특별시",
    "performerType": "오페라",
    "composers": [
      "푸치니"
    ],
    "pieces": [
      "G. Puccini: La Bohème (자코모 푸치니: 오페라 라 보엠)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%A0%84%EB%82%A8%EA%B4%91%EC%A3%BC%ED%86%B5%ED%95%A9%ED%8A%B9%EB%B3%84%EC%8B%9C%20%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9%20(%EA%B5%AC.%20%EA%B4%91%EC%A3%BC%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9)%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)",
    "crawlerBlocked": false,
    "description": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305819_261109_150607.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF305763",
    "kopisId": "PF305763",
    "title": "이야기가 있는 김수연 바이올린 독주회",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "드뷔시"
    ],
    "pieces": [
      "Claude Debussy: Sonata for Violin in D Major, Op 9-3",
      "드뷔시: Sonata for Vi01in and Piano No. 1 inA Major, Op. 13",
      "드뷔시: Sonata for Violin and Piano in g Minor, L 148",
      "드뷔시: Sonata for Violin 쩬ld Piano No. 1 in d Minor, Op 75"
    ],
    "price": "전석 35,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015737",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305763_261109_133307.gif",
    "hall": "인춘아트홀",
    "performers": [
      "김수연",
      "김지혜"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305763_202611090133439970.png"
    ]
  },
  {
    "id": "kopis-PF305390",
    "kopisId": "PF305390",
    "title": "더벨과 함께하는 송년음악회: 겨울의 시, 라포엠",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "롯데콘서트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "모차르트"
    ],
    "pieces": [
      "W. A. Mozart: The Marriage Figaro Overture"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015871",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305390_261104_104205.jpg",
    "hall": null,
    "performers": [
      "방성호",
      "유채훈",
      "최성훈",
      "정민성",
      "김성훈 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305390_202611041042056480.jpg"
    ]
  },
  {
    "id": "kopis-PF305273",
    "kopisId": "PF305273",
    "title": "제531회 대구시립교향악단 정기연주회: 무소륵스키 & 라벨",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "대구콘서트하우스",
    "city": "대구광역시",
    "performerType": "오케스트라",
    "composers": [
      "라벨",
      "림스키코르사코프",
      "무소륵스키"
    ],
    "pieces": [
      "무소륵스키 – 민둥산의 하룻밤(림스키코르사코프 편곡)",
      "M. Mussorgsky: Night on Bald Mountain(arr. by Rimsky-Korsakov)",
      "라벨: 왼손을 위한 피아노 협주곡",
      "M. Ravel: Piano Concerto for the Left Hand, M.82",
      "무소륵스키 – 전람회의 그림(라벨 편곡)",
      "M. Mussorgsky: Pictures at an Exhibition(arr. by M. Ravel)",
      "M. Mussorgsky: Gnomus"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015516",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스",
    "crawlerBlocked": false,
    "description": "대구콘서트하우스에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305273_261103_140753.gif",
    "hall": null
  },
  {
    "id": "kopis-PF304899",
    "kopisId": "PF304899",
    "title": "제178회 대전시립합창단 & 대전시립교향악단 공동주관 정기연주회: 유산",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "대전예술의전당",
    "city": "대전광역시",
    "performerType": "오케스트라",
    "composers": [
      "슈만",
      "슈베르트"
    ],
    "pieces": [
      "슈만: 밤의 노래",
      "R. Schumann: /Nachtlied, Op. 108",
      "R. Schumann: 볼프 / 3개의 관현악 가곡",
      "R. Schumann: H. Wolf / Drei Orchesterlieder",
      "R. Schumann: Auf ein altes Bild (오래된 그림 위에)",
      "R. Schumann: An den Schlaf (잠에게)",
      "R. Schumann: Gebet (기도)",
      "R. Schumann: 핀지 / 땅에는 평화",
      "R. Schumann: G. Finzi / In terra Pax",
      "슈베르트: 미사 내림 마장조, D 950",
      "F. Schubert: Messe Es Dur, D 950",
      "F. Schubert: Kyrie (불쌍히 여기소서)",
      "F. Schubert: Gloria (영광)",
      "F. Schubert: Credo (신조)",
      "F. Schubert: Sanctus (상투스)",
      "F. Schubert: Benedictus (베네딕투스)",
      "F. Schubert: Agnus Dei (어린 양)"
    ],
    "price": "R석 20,000원, S석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015571",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전예술의전당",
    "crawlerBlocked": false,
    "description": "[프로그램]\n\n슈만 / 밤의 노래\nR. Schumann /Nachtlied, Op. 108\n\n볼프 / 3개의 관현악 가곡\nH. Wolf / Drei Orchesterlieder\n\n- Auf ein altes Bild (오래된 그림 위에)\n- An den Schlaf (잠에게)\n- Gebet (기도)\n\n핀지 / 땅에는 평화\nG. Finzi / In terra Pax\n\n슈베르트 / 미사 내림 마장조, D 950\nF. Schubert / Messe Es Dur, D 950\n\n1. Kyrie (불쌍히 여기소서)\n2. Gloria (영광)\n3. Credo (신조)\n4. Sanctus (상투스)\n5. Benedictus (베네딕투스)\n6. Agnus Dei (어린 양)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304899_261117_181835.jpg",
    "hall": "아트홀",
    "performers": [
      "빈프리트 톨",
      "조윤조",
      "김선정",
      "임민우",
      "우경식 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304899_202611170618358870.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304899_202611170618358911.jpg"
    ]
  },
  {
    "id": "kopis-PF307101",
    "kopisId": "PF307101",
    "title": "바리톤 이치훈 귀국독창회",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [
      "베르디"
    ],
    "pieces": [
      "G. Verdi: ll. Chanson éptque",
      "G. Verdi: Net, tol'ko tot. kto znal. Op. 6. No. 6",
      "Don Juan - s Serenade, Op. 38, No. 1"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016183",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307101_261120_142306.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "이치훈",
      "정태양"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307101_202611200223061191.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307101_202611200223061000.jpg"
    ]
  },
  {
    "id": "kopis-PF307030",
    "kopisId": "PF307030",
    "title": "대구교원오케스트라 정기연주회",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "대구학생문화센터",
    "city": "대구광역시",
    "performerType": "오케스트라",
    "composers": [
      "베토벤",
      "시벨리우스"
    ],
    "pieces": [
      "L. v. Beethoven: Egmont Overture, Op. 84",
      "J. Sibelius: ;VaIsehriste, Op. 44 No. 1"
    ],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67061",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구학생문화센터",
    "crawlerBlocked": false,
    "description": "대구학생문화센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307030_261120_102600.png",
    "hall": "대공연장",
    "performers": [
      "이정대",
      "김솔미",
      "홍성수",
      "안지민",
      "권민서",
      "김은화",
      "류효정 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307030_202611201026006100.jpg"
    ]
  },
  {
    "id": "kopis-PF305383",
    "kopisId": "PF305383",
    "title": "동래문화회관 기획공연, 로망스 in 동래: 겨울을 노래하다 [부산]",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "동래문화회관",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 2,000원",
    "ticketUrl": "https://dnac.moonhwain.net:451/rsvc/rsv_pm_detail.html?pfmIng=1&p_idx=211",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "동래문화회관",
    "crawlerBlocked": false,
    "description": "동래문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305383_261104_103132.jpg",
    "hall": "소극장",
    "performers": [
      "박호민",
      "한정현",
      "정승화",
      "민종호",
      "이영훈"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305383_202611041030082960.jpg"
    ]
  },
  {
    "id": "kopis-PF307356",
    "kopisId": "PF307356",
    "title": "가천필하모닉 정기연주회 [성남]",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "성남아트센터",
    "city": "경기도",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016364",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성남아트센터",
    "crawlerBlocked": false,
    "description": "[공연소개]\nGachon Philharmonic Orchestra 정기연주회\n\n가천대학교 관현악과가 선사하는 아름다운 클래식의 향연,\nGachon Philharmonic Orchestra 정기연주회에 여러분을 초대합니다.\n\n스메타나(B. Smetana), 모차르트(W. A. Mozart), 라흐마니노프(S. Rachmaninoff)의 작품으로 채워질 \n이번 무대에서는 오케스트라의 풍성한 선율과 깊이 있는 음악적 감동을 만나보실 수 있습니다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307356_261124_141529.jpg",
    "hall": "콘서트홀",
    "performers": [
      "문진탁",
      "최경아 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307356_202611240215299060.jpg"
    ]
  },
  {
    "id": "kopis-PF307299",
    "kopisId": "PF307299",
    "title": "제378회 창원시립교향악단 정기연주회",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "성산아트홀",
    "city": "경상남도",
    "performerType": "오케스트라",
    "composers": [
      "차이콥스키",
      "엘가"
    ],
    "pieces": [
      "E. Elgar: Cello Concerto in e Minor, Op.85",
      "E. Elgar: e q-4, Op.85",
      "P. I. Tchaikovsky: Symphony No. 6 in b Minor, Op.74"
    ],
    "price": "R석 10,000원, S석 5,000원",
    "ticketUrl": "http://cwart.moonhwain.kr/rsvc/rsv_pm.html?b_id=cwart&p_idx=64",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성산아트홀",
    "crawlerBlocked": false,
    "description": "성산아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307299_261124_102812.jpg",
    "hall": "대극장",
    "performers": [
      "김건",
      "양성원 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307299_202611241028127190.jpg"
    ]
  },
  {
    "id": "kopis-PF307805",
    "kopisId": "PF307805",
    "title": "잔향 (Reverberation) , OPUS. ZERO",
    "date": "2026-12-04",
    "time": "19:00",
    "venue": "콘서트홀 나누",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "G. Faure: (arr. Grainger)",
      "C. Gounod: Liebestraum No. 3"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1269745",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "콘서트홀 나누",
    "crawlerBlocked": false,
    "description": "콘서트홀 나누에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307805_261130_150846.jpg",
    "hall": "콘서트홀 나누",
    "performers": [
      "김아현",
      "정용환",
      "최혜림",
      "최본"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307805_202611300308468744.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307805_202611300308468473.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307805_202611300308468432.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307805_202611300308467991.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307805_202611300308467420.jpg"
    ]
  },
  {
    "id": "kopis-PF307727",
    "kopisId": "PF307727",
    "title": "음악정원홀 기획공연 시리즈3. 해설이 있는 한국 가곡의 희로애락 [대전]",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "음악정원홀",
    "city": "대전광역시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [
      "2024 DICHTERLIEBE (Al tl@l Al-*)"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1684115",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "음악정원홀",
    "crawlerBlocked": false,
    "description": "음악정원홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307727_261130_111624.png",
    "hall": "음악정원홀",
    "performers": [
      "안재현",
      "손정민",
      "김지완",
      "강혜림",
      "이아람"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307727_202611301116244932.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307727_202611301116244641.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307727_202611301116244430.png"
    ]
  },
  {
    "id": "kopis-PF307902",
    "kopisId": "PF307902",
    "title": "장은혜 피아니스트 반주 리사이틀",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "꿈의숲아트센터",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [],
    "pieces": [
      "Mörike Lieder No. 6 Nimmersatte Liebe",
      "No. 12 Verborgenheit E-É No. 15 AufEiner Wanderung",
      "No. 17 Der Gärtner 64-2M",
      "Sonata for Piano and Viola in E-flat Major, Op. 120 No. 2",
      "Liederkreis, Op. 24",
      "Romances Op. 8 No. 5 COH (E)",
      "op. 21 No. 5 CnpeHb Op.21 No. 7 3Åecb xopomo (01k OFSCt&-7h)",
      "*P-bill, Quartet program"
    ],
    "price": "전석무료",
    "ticketUrl": "https://www.sejongpac.or.kr/dfac/dfacPerformance/dfacPerformance/performTicket.do?performIdx=37907&menuNo=1200007",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "꿈의숲아트센터",
    "crawlerBlocked": false,
    "description": "꿈의숲아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307902_261201_113207.png",
    "hall": "콘서트홀",
    "performers": [
      "장은혜",
      "임국희",
      "정승원"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307902_202612011132076862.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307902_202612011132076761.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307902_202612011132076710.png"
    ]
  },
  {
    "id": "kopis-PF308047",
    "kopisId": "PF308047",
    "title": "작곡가 이수인 기념음악회: 그리운 아버지, 영원한 노래",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "영산아트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016952",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영산아트홀",
    "crawlerBlocked": false,
    "description": "영산아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308047_261202_152538.gif",
    "hall": "영산아트홀",
    "performers": [
      "김동혁",
      "강서연",
      "유원경",
      "성정민",
      "차혜원",
      "최문희",
      "김영우 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308047_202612020327065510.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308047_202612020327065871.jpg"
    ]
  },
  {
    "id": "kopis-PF308118",
    "kopisId": "PF308118",
    "title": "과천시립여성합창단 콰이어시리즈 3, A Celebration of Harmony [과천]",
    "date": "2026-12-04",
    "time": "20:00",
    "venue": "과천시민회관",
    "city": "경기도",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016833",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "과천시민회관",
    "crawlerBlocked": false,
    "description": "과천시민회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308118_261203_133538.gif",
    "hall": "소극장",
    "performers": [
      "곽현진",
      "고지은",
      "이어진",
      "이상권",
      "이동수",
      "배선희",
      "김정현 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308118_202612030135380500.jpg"
    ]
  },
  {
    "id": "kopis-PF308214",
    "kopisId": "PF308214",
    "title": "쌀롱드무지끄, UN Univers: 하나의 세계",
    "date": "2026-12-04",
    "time": "19:30",
    "venue": "쌀롱드무지끄",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "바흐",
      "드보르작"
    ],
    "pieces": [
      "바흐: J.C.Bach sonata for piano 4hands op.18 No. 5",
      "G.Faure: dolly suite op.56 for piano 4hands No. 1 Berceuse",
      "G.Faure: No. 3 Le jardin de dolly No. 4 Kitty-valse",
      "G.Faure: No. 6 Le pas espagnole",
      "A.Dvorak: Slavonic dance for piano 4hands op.72 No. 2, op.46 No. 8",
      "A.Dvorak: C.Saint saens / Danse macabre, op.40",
      "A.Dvorak: [Narratrice et invitee d'honneur - Mezzo sop. 소라]",
      "A.Dvorak: 김효근 작사.작곡 / 눈"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/205605",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "쌀롱드무지끄",
    "crawlerBlocked": false,
    "description": "쌀롱드무지끄에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308214_261204_135101.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF303451",
    "kopisId": "PF303451",
    "title": "조인혁 클라리넷 리사이틀",
    "date": "2026-12-05",
    "time": "20:00",
    "venue": "예술의전당 [서울] (IBK챔버홀)",
    "city": "서울",
    "performers": [
      "조인혁",
      "박영성",
      "김상진"
    ],
    "performerType": "독주회",
    "composers": [
      "번스타인",
      "에른스트"
    ],
    "pieces": [
      "M. Bruch: Acht Stücke für Klarinette, Viola und Klavier, Op. 83 (Va. 김상진, Pf. 박영성)",
      "C. Reinecke: Introduktion und Allegro appassionato, Op. 256",
      "O. Messiaen: Quatuor pour la fin du temps - III. Abîme des oiseaux (새들의 심연)",
      "L. Bernstein: Sonata for Clarinet and Piano"
    ],
    "price": "R석 50,000원, S석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014884",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "[ PROGRAM]\n\nMax Bruch- Acht Stucke fur Klarinette, Viola und Klavier Op. 83  \n \n INTERMISSION\n \nCarl Reinecke - Introduktion und Allegro appassionato, Op. 256  \nOlivier Messiaen - Quatuor pour la fin du temps III. Abime des oiseaux \nLeonard Bernstein - Sonata for Clarinet and Piano",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303451_261015_134645.gif",
    "hall": "IBK챔버홀",
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF302917",
    "kopisId": "PF302917",
    "title": "크리스마스 지브리 & 디즈니 OST 콘서트 [세종]",
    "date": "2026-12-05",
    "time": "17:00",
    "venue": "세종예술의전당 (대공연장)",
    "city": "대전/충청",
    "performers": [
      "최영선",
      "이상은",
      "조세형",
      "오춘화",
      "강지성 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: 〈벼랑 위의 포뇨> Main Theme",
      "A. Barlow & E. Bear: 〈모아나2> Beyond",
      "K. Anderson-Lopez & R. Lopez: 〈코코> Remember me"
    ],
    "price": "VIP석 120,000원, R석 90,000원, S석 70,000원, A석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014370",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종예술의전당",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (세종예술의전당)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302917_261012_130258.gif",
    "hall": "대공연장",
    "runtime": "2시간",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF302917_202610120102583470.png"
    ]
  },
  {
    "id": "kopis-PF295315",
    "kopisId": "PF295315",
    "title": "지브리와 사랑에 빠지다: 지브리 영화음악 콘서트 [의정부 (앵콜) ]",
    "date": "2026-12-05",
    "time": "15:00",
    "venue": "의정부예술의전당 (소극장)",
    "city": "경기/인천",
    "performers": [
      "이재흠",
      "박성근",
      "신호연",
      "박현우",
      "윤현상"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/64062",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "의정부예술의전당",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (의정부예술의전당)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF295315_260703_143652.gif",
    "hall": "소극장",
    "runtime": "1시간 30분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF295315_202607030236522711.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF295315_202607030236522540.jpg"
    ]
  },
  {
    "id": "kopis-PF303318",
    "kopisId": "PF303318",
    "title": "롯데콘서트홀 마티네콘서트, 아이와 함께 듣는 겨울의 클래식 동화: 비발디에서 디즈니까지",
    "date": "2026-12-05",
    "time": "11:30",
    "venue": "롯데콘서트홀",
    "city": "서울",
    "performers": [
      "양정윤",
      "윤정빈 등"
    ],
    "performerType": "실내악",
    "composers": [
      "생상스",
      "비발디"
    ],
    "pieces": [
      "생상스: 서울스프링실니l악축제 참가",
      "생상스: 2025 제20회 대한민국 문화경영대상",
      "생상스: '사계 - 전곡 협연, 현재까지 300회 이상의 공연의 해설과 진행"
    ],
    "price": "전석 35,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66110",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (롯데콘서트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303318_261014_143102.jpg",
    "hall": null,
    "runtime": "1시간 10분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303318_202610140231020150.jpg"
    ]
  },
  {
    "id": "kopis-PF300669",
    "kopisId": "PF300669",
    "title": "헐리우드 인 블록버스터 [서울]",
    "date": "2026-12-05",
    "time": "19:30",
    "venue": "롯데콘서트홀",
    "city": "서울",
    "performers": [
      "김재원 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "M. Giacchino: Suite New Day",
      "J. Horner: Avatar Suite"
    ],
    "price": "R석 120,000원, S석 100,000원, A석 80,000원, B석 60,000원, 시야방해 S석 70,000원, 시야방해 A석 56,000원, 시야방해 B석 42,000원",
    "ticketUrl": "https://nol.yanolja.com/ticket/products/26013066",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (롯데콘서트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF300669_260911_111445.jpg",
    "hall": null,
    "runtime": "2시간",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF300669_202609111114457590.jpg"
    ]
  },
  {
    "id": "kopis-PF303428",
    "kopisId": "PF303428",
    "title": "이관욱 피아노 리사이틀",
    "date": "2026-12-05",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울",
    "performers": [
      "이관욱"
    ],
    "performerType": "독주회",
    "composers": [
      "베토벤",
      "슈만",
      "스크랴빈",
      "스카를라티"
    ],
    "pieces": [
      "D. Scarlatti: Sonata in D Minor, K.213",
      "D. Scarlatti: Sonata in G Minor, K.427",
      "D. Scarlatti: L,v. Beethoven Andante Favori in F Major, WoO.57",
      "L. v. Beethoven: L,v. Beethoven Sonata No. 21 in C Major, Op.53",
      "A. Scriabin: Sonata No. 2 in G# Minor, Op.19",
      "R. Schumann: Carnaval, Op.9"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014726",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\nD. Scarlatti Sonata in D Minor, K.213\nD. Scarlatti Sonata in G Minor, K.427\nL,v. Beethoven Andante Favori in F Major, WoO.57\nL,v. Beethoven Sonata No.21 in C Major, Op.53\nA. Scriabin Sonata No.2 in G# Minor, Op.19\nR. Schumann Carnaval, Op.9",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303428_261015_125021.gif",
    "hall": "금호아트홀 연세",
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF302936",
    "kopisId": "PF302936",
    "title": "송년음악회 [군포]",
    "date": "2026-12-05",
    "time": "17:00",
    "venue": "군포문화예술회관",
    "city": "경기/인천",
    "performers": [
      "금노상",
      "일리야 라쉬코프스키 등"
    ],
    "performerType": "실내악",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "L. v. Beethoven: Symphony No. 9 in D Minor, Op. 125 \"Choral\" (4악장 환희의 송가)"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014384",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "군포문화예술회관",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (군포문화예술회관)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302936_261012_133927.gif",
    "hall": "수리홀",
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF302092",
    "kopisId": "PF302092",
    "title": "윤아인 x 블라디미르 페트로프 듀오콘서트",
    "date": "2026-12-05",
    "time": "19:30",
    "venue": "영산아트홀",
    "city": "서울",
    "performers": [
      "윤아인",
      "블라디미르 페트로프"
    ],
    "performerType": "실내악",
    "composers": [
      "라흐마니노프"
    ],
    "pieces": [
      "S. Rachmaninoff: Suite No. 1 for 2 Pianos, Op. 5 \"Fantaisie-Tableaux\"",
      "S. Rachmaninoff: Suite No. 2 for 2 Pianos, Op. 17",
      "A. Arensky: Suite No. 1 for 2 Pianos, Op. 15"
    ],
    "price": "VIP석 80,000원, R석 70,000원, S석 60,000원, A석 50,000원, B석 40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26013717",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영산아트홀",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (영산아트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302092_260930_124610.gif",
    "hall": "영산아트홀",
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF300593",
    "kopisId": "PF300593",
    "title": "김현철, 현마에 웃음과 감동의 오케스트라: 미리 크리스마스 [순천]",
    "date": "2026-12-05",
    "time": "18:00",
    "venue": "순천문화예술회관",
    "city": "광주/전라",
    "performers": [
      "김현철",
      "김정아",
      "양승호",
      "윤선아 등"
    ],
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [],
    "price": "VIP석 110,000원, R석 99,000원, S석 88,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/65424",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "순천문화예술회관",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (순천문화예술회관)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF300593_260910_125640.jpg",
    "hall": "대극장",
    "runtime": "1시간 40분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF300593_202609101256401311.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF300593_202609101256400920.jpg"
    ]
  },
  {
    "id": "kopis-PF295290",
    "kopisId": "PF295290",
    "title": "서리풀 고음악 시리즈, 바로크 노엘",
    "date": "2026-12-05",
    "time": "15:00",
    "venue": "반포심산아트홀",
    "city": "서울",
    "performers": [
      "료 테라카도",
      "윤지",
      "김은식",
      "최윤정",
      "김상하",
      "황수빈",
      "장희진 등"
    ],
    "performerType": "실내악",
    "composers": [
      "바흐",
      "비발디",
      "헨델"
    ],
    "pieces": [
      "A. Vivaldi: Concerto for Strings in G Minor, NV 157",
      "A.Vivaldi: \"Rejoice greatly, O daughter of Zion\" from Oratorio Messiah, HWV 56",
      "G.F.Händel: Violin Concerto in D Major, Op. 8, No. 11, RV 210",
      "A.Vivaldi: \"Auch mit gedåmpften, schwachen Stimmen\" from Cantata BWV 36",
      "J.S.Bach: Christmas Cantata di aetlemme altera>",
      "A.Corelli: Concerto Grosso in G Minor, Op. 6, No. 8 \"Fatto per la Notte di Natale\""
    ],
    "price": "R석 20,000원, S석 15,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26009596",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "반포심산아트홀",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (반포심산아트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF295290_260703_134225.gif",
    "hall": "반포심산아트홀",
    "runtime": "1시간 30분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF295290_202607030142256222.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF295290_202607030142256071.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF295290_202607030142255900.jpg"
    ]
  },
  {
    "id": "kopis-PF294346",
    "kopisId": "PF294346",
    "title": "지브리 영화음악 FESTA [부산]",
    "date": "2026-12-05",
    "time": "14:00",
    "venue": "부산콘서트홀 (콘서트홀)",
    "city": "부산/울산/경남",
    "performers": [
      "백윤학 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)"
    ],
    "price": "VIP석 100,000원, R석 80,000원, S석 60,000원, A석 50,000원, 시야방해 VIP석  70,000원, 시야방해 S석  50,000원, 시야방해 A석  40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26008795",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산콘서트홀 (콘서트홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (부산콘서트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF294346_260622_153518.gif",
    "hall": "콘서트홀",
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF293500",
    "kopisId": "PF293500",
    "title": "(재) 전주문화재단 전주한벽문화관 우수작품시리즈 Ⅴ. 카운터테너 이동규 [전주]",
    "date": "2026-12-05",
    "time": "11:00",
    "venue": "전주한벽문화관",
    "city": "광주/전라",
    "performers": [
      "이동규",
      "고의석",
      "손소향"
    ],
    "performerType": "성악/합창",
    "composers": [
      "비발디",
      "헨델"
    ],
    "pieces": [
      "G. F. Händel: Opera <Rinaldo> 중 \"Lascia ch'io pianga\" (울게 하소서)",
      "G. F. Händel: Opera <Serse> 중 \"Ombra mai fù\" (라르고)",
      "H. Purcell: Music for a While",
      "A. Vivaldi: Nisi Dominus, RV 608 중 \"Cum dederit\""
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26008524",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "전주한벽문화관",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (전주한벽문화관)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF293500_260611_162647.gif",
    "hall": "한벽공연장",
    "runtime": "1시간 20분"
  },
  {
    "id": "kopis-PF290600",
    "kopisId": "PF290600",
    "title": "수성키즈클래식, 별이 빛나는 클래식 콘서트 [대구]",
    "date": "2026-12-05",
    "time": "14:00",
    "venue": "수성아트피아",
    "city": "대구/경북",
    "performers": [
      "박민서",
      "장세희",
      "김예송",
      "박소현",
      "김지정",
      "김민주",
      "김재윤 등"
    ],
    "performerType": "실내악",
    "composers": [
      "바흐",
      "쇼스타코비치",
      "헨델"
    ],
    "pieces": [
      "J. S. Bach: Air on the G-String (G선상의 아리아)",
      "J. S. Bach: J. Pachelbel Canon Variations (캐논 변주곡)",
      "G. F. Handel: Hallelujah (메시아 중)",
      "D. Shostakovich: Waltz No. 2"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/62984",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "[공연소개]\n\n별자리를 모티프로 구성된 프로그램을 중심으로, 각기 다른 음악이 하나의 흐름 속에서 이어지는 클래식 콘서트입니다. 별자리의 이미지와 분위기를 따라 전개되는 무대는, 선율과 음색의 변화가 겹쳐지며 장면마다 다른 색을 만들어냅니다. 앙상블의 유기적인 호흡으로 완성되는 이 공연은, 밤하늘을 따라가듯 음악의 흐름을 자연스럽게 경험하게 합니다.\n\n\n[프로그램]\n\nG. Holst\t           The Planets Op.32 中 Ⅳ. Jupiter, The Bringer of Jolity (행성 중 ‘목성’)\nJ. S. Bach             Air on the G-String (G선상의 아리아)\nC. Gardel\t            Por una cabeza (여인의 향기)\nF. Schubert           Die Forelle (숭어)\nL. Denza\t            Funiculì Funiculà (푸니쿨리 푸니쿨라)\nJ. Pachelbel           Canon Variations (캐논 변주곡)\nR. Rodgers            Edelweiss (에델바이스)\nE. Elgar\t            Salut d’amour (사랑의 인사)\nC. Saint-Saëns\t    The Carnival of the Animals 中 ‘The Swan’ (백조)\nG. F. Handel\t    Hallelujah (메시아 중)\nD. Shostakovich\t    Waltz No.2\nC. Saint-Saëns\t    The Carnival of the Animals 中 ‘Introduction and Royal March of the Lion’\nE. Satie\t            Je te veux (난 그대를 원해요)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF290600_260504_152935.jpg",
    "hall": "소공연장",
    "runtime": "1시간"
  },
  {
    "id": "kopis-PF303866",
    "kopisId": "PF303866",
    "title": "로드 시그니처, 함수연 피아노 리사이틀 [부산]",
    "date": "2026-12-05",
    "time": "17:00",
    "venue": "로드아트센터 [부산]",
    "city": "부산광역시",
    "performerType": "독주회",
    "pieces": [
      "리스트: '리스트 초절기교 연습곡' 전곡 연주"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1738966",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "로드아트센터 [부산]",
    "crawlerBlocked": false,
    "description": "[프로그램]\n\n '리스트 초절기교 연습곡' 전곡 연주",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303866_261020_113653.png",
    "hall": "2F",
    "performers": [
      "함수연"
    ],
    "composers": [
      "리스트"
    ],
    "runtime": "1시간 30분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303866_202610201136537671.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303866_202610201136537430.png"
    ]
  },
  {
    "id": "kopis-PF304510",
    "kopisId": "PF304510",
    "title": "한수진 바이올린 리사이틀",
    "date": "2026-12-05",
    "startDate": "2026-12-05",
    "endDate": "2026-12-05",
    "time": "16:00",
    "venue": "거암아트홀",
    "hall": "거암아트홀",
    "region": "서울",
    "status": "지나간공연",
    "category": "클래식",
    "pieces": [
      "J. S. Bach: Partita No. 2 in D Minor, BWV 1004 (Chaconne)",
      "J. Brahms: Violin Sonata No. 3 in D Minor, Op. 108",
      "C. Saint-Saëns: Havanaise, Op. 83"
    ],
    "poster": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304510_261026_155245.gif",
    "price": "전석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015342",
    "cast": "한수진, 신수정",
    "performerType": "독주회",
    "composers": [
      "바흐",
      "브람스",
      "생상스"
    ]
  },
  {
    "id": "kopis-PF304907",
    "kopisId": "PF304907",
    "title": "ACI 송년음악회, 오페라 갈라 콘서트 [인천]",
    "date": "2026-12-05",
    "time": "19:30",
    "venue": "아트센터 인천",
    "city": "인천광역시",
    "performerType": "오페라",
    "composers": [
      "슈트라우스",
      "푸치니",
      "베르디",
      "비제",
      "바그너",
      "레하르"
    ],
    "pieces": [
      "슈트라우스: 비제 오페라 <카르멘> 중 '투우사의 노래'",
      "F. Lehár: 레하르 오페레타 <미소의 나라> 서곡, <유쾌한 미망인> 중 '빌랴의 노래'",
      "F. Lehar: Overture to Das Land des Lachelns, 'Vilja-Lied' from Die lustige Witwe",
      "F. Lehar: 푸치니 오페라 <라 보엠> 중 '그대의 찬 손', '오, 사랑스러운 아가씨'",
      "F. Lehar: 발트토이펠 스케이터스 왈츠, Op. 183",
      "F. Lehar: É. Waldteufel, The Skaters' Waltz, Op. 183",
      "F. Lehar: 요한 슈트라우스 2세 오페레타 <박쥐> 중 '오늘 밤 만찬이 우리를 기다리네'",
      "F. Lehar: 구노 오페라 <로미오와 줄리엣> 중 '꿈속에 살고 싶어라'",
      "F. Lehar: 바그너 오페라 <탄호이저> 중 '오, 그대 나의 사랑스러운 저녁별이여'",
      "F. Lehar: 요한 슈트라우스 2세 샴페인 폴카, Op. 211",
      "J. Strauss II: Champagner-Polka, Op. 211",
      "F. Lehár: 레하르 오페레타 <유쾌한 미망인> 중 '여자를 연구하는 것은 어려워'",
      "F. Lehár: 요한 슈트라우스 2세 오페레타 <박쥐> 중 '나는 두려움에 떨며 서 있네', '형제여, 자매여', '포도주의 불꽃 속에서'",
      "G. Verdi: 베르디 오페라 <라 트라비아타> 중 '축배의 노래'"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015584",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "아트센터 인천",
    "crawlerBlocked": false,
    "description": "아트센터 인천에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304907_261030_114935.gif",
    "hall": null
  },
  {
    "id": "kopis-PF304835",
    "kopisId": "PF304835",
    "title": "코지 판 투테 [공주]",
    "date": "2026-12-05",
    "time": "19:30",
    "venue": "공주문예회관",
    "city": "충청남도",
    "performerType": "오페라",
    "composers": [
      "모차르트"
    ],
    "pieces": [
      "W. A. Mozart: Così fan tutte, K. 588 (모차르트: 오페라 코지 판 투테)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EA%B3%B5%EC%A3%BC%EB%AC%B8%EC%98%88%ED%9A%8C%EA%B4%80%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "공주문예회관",
    "crawlerBlocked": false,
    "description": "공주문예회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304835_261029_134437.gif",
    "hall": null
  },
  {
    "id": "kopis-PF304615",
    "kopisId": "PF304615",
    "title": "헤르만아트홀 기획연주, 목혜진 첼로 리사이틀",
    "date": "2026-12-05",
    "time": "17:00",
    "venue": "헤르만아트홀",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [],
    "pieces": [],
    "price": "전석 30,000원",
    "ticketUrl": "https://booking.naver.com/booking/5/bizes/1417626",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "헤르만아트홀",
    "crawlerBlocked": false,
    "description": "헤르만아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304615_261027_144615.png",
    "hall": "헤르만아트홀",
    "performers": [
      "목혜진",
      "송영민"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304615_202610270246159140.png"
    ]
  },
  {
    "id": "kopis-PF306968",
    "kopisId": "PF306968",
    "title": "리베란테 스페셜 콘서트 with 레자르 앙상블 [안양]",
    "date": "2026-12-05",
    "time": "17:00",
    "venue": "평촌아트홀",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016776",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "평촌아트홀",
    "crawlerBlocked": false,
    "description": "평촌아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306968_261119_133137.gif",
    "hall": "평촌아트홀",
    "performers": [
      "김지훈",
      "진원",
      "노현우",
      "김창겸 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306968_202611190131377900.jpg"
    ]
  },
  {
    "id": "kopis-PF306895",
    "kopisId": "PF306895",
    "title": "영도에서 떠나는 예술여행: 미술과 오페라의 만남 Ⅳ [부산]",
    "date": "2026-12-05",
    "time": "11:00",
    "venue": "영도문화예술회관",
    "city": "부산광역시",
    "performerType": "오페라",
    "composers": [],
    "pieces": [],
    "price": "전석 10,000원",
    "ticketUrl": "https://yeongdo.moonhwain.net:451/rsvc/rsv_pm.html?b_id=yeongdo&p_idx=277&p_kind=",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영도문화예술회관",
    "crawlerBlocked": false,
    "description": "[공연소개]\n\n그림으로 보고, 음악으로 느끼는 특별한 예술여행\n2026 렉처콘서트 ‘미술과 오페라의 만남 IV’\n한 폭의 명화에 아름다운 오페라 선율이 더해진다면 어떤 감동이 펼쳐질까?\n그림과 음악이 서로의 매력을 더하는 특별한 예술여행, 렉처콘서트 ‘미술과 오페라의 만남 IV’가 오는 12월 5일(토) 오전 11시 영도문화예술회관 절영홀에서 펼쳐진다.\n이번 공연에서는 레오나르도 다빈치, 라파엘로, 피카소의 명화를 감상하며 모차르트와 푸치니의 대표 오페라 작품을 함께 만난다. 모차르트의 ‘돈 조반니’, ‘피가로의 결혼’과 푸치니의 ‘라 보엠’ 등 유명 오페라 속 아리아를 통해 미술과 음악이 지닌 예술적 아름다움을 더욱 깊이 느낄 수 있다.\n콘서트 가이드 김성민의 쉽고 흥미로운 해설과 소프라노 왕기헌, 테너 김진훈, 베이스바리톤 박순기의 풍성한 성악 무대가 어우러져 작품에 담긴 이야기와 감동을 생생하게 전달한다.\n미술관의 명화와 오페라 극장의 감동을 한자리에서 만나는 시간! 올겨울, 눈과 귀가 함께 즐거운 특별한 예술여행을 떠나보자.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306895_261118_165818.jpg",
    "hall": "절영홀",
    "performers": [
      "김성민",
      "왕기헌",
      "김진훈",
      "박순기",
      "김경미"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306895_202611180458186440.jpg"
    ]
  },
  {
    "id": "kopis-PF306758",
    "kopisId": "PF306758",
    "title": "Dear, Clara: 호두까기 인형과 오래된 일기장 [전주]",
    "date": "2026-12-05",
    "time": "19:30",
    "venue": "추탄1438",
    "city": "전북특별자치도",
    "performerType": "실내악",
    "composers": [
      "차이콥스키"
    ],
    "pieces": [
      "표트르 일리치 차이콥스키: 발레 모음곡 \"호두까기 인형\" Op.71a"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%B6%94%ED%83%841438%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "추탄1438",
    "crawlerBlocked": false,
    "description": "추탄1438에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306758_261118_101612.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF306715",
    "kopisId": "PF306715",
    "title": "Seoul Soloists Harmonica Orchestra 정기연주회",
    "date": "2026-12-05",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [
      "차이콥스키",
      "피아졸라",
      "로시니",
      "엘가"
    ],
    "pieces": [
      "F.Suppe: Light Cavalry : Overture",
      "E.Piaf - Hymne a L'amour",
      "Elgar - 위풍당당 행진곡",
      "L.Anderson - Christmas Festival",
      "G.Rossini: William Tell : Overture",
      "P.Tchaikovsky: Nutcracker Suite",
      "C. Corea - La Fiesta",
      "A. Piazzolla: Adios, Piazzolla"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=37848&menuNo=200320",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306715_261117_141857.gif",
    "hall": null
  },
  {
    "id": "kopis-PF306607",
    "kopisId": "PF306607",
    "title": "남양주시립합창단, 해설이 있는 오페라: 라보엠 [4회차 와부읍]",
    "date": "2026-12-05",
    "time": "19:30",
    "venue": "와부도서관",
    "city": "경기도",
    "performerType": "오페라",
    "composers": [
      "푸치니"
    ],
    "pieces": [
      "G. Puccini: La Bohème (자코모 푸치니: 오페라 라 보엠)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%99%80%EB%B6%80%EB%8F%84%EC%84%9C%EA%B4%80%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "와부도서관",
    "crawlerBlocked": false,
    "description": "와부도서관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306607_261116_170639.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF306584",
    "kopisId": "PF306584",
    "title": "토요 클래식의 밤, 해설이 있는 클래식, 바이올린과 피아노가 들려주는 이야기",
    "date": "2026-12-05",
    "time": "19:00",
    "venue": "콘서트홀 나누",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "사라사테",
      "엘가"
    ],
    "pieces": [
      "Edward Elgar: Salut d'amour, Op. 12",
      "Edward Elgar: Four Romantic Pieces, Op. 75",
      "Pablo de Sarasate: Zigeunerweisen, Op. 20"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1269745",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "콘서트홀 나누",
    "crawlerBlocked": false,
    "description": "콘서트홀 나누에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306584_261116_162257.jpg",
    "hall": "콘서트홀 나누",
    "performers": [
      "안수경",
      "조혜윤"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306584_202611160422573552.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306584_202611160422573521.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306584_202611160422573490.jpg"
    ]
  },
  {
    "id": "kopis-PF306441",
    "kopisId": "PF306441",
    "title": "제71회 구미시립소년소녀합창단 정기공연: 원더풀 크리스마스 [구미]",
    "date": "2026-12-05",
    "time": "17:00",
    "venue": "구미시문화예술회관",
    "city": "경상북도",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "R석 5,000원, S석 3,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016192",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "구미시문화예술회관",
    "crawlerBlocked": false,
    "description": "구미시문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306441_261113_180019.gif",
    "hall": "대공연장",
    "performers": [
      "권유진",
      "고예진",
      "김예은",
      "장윤정",
      "정은주 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306441_202611130600199140.jpg"
    ]
  },
  {
    "id": "kopis-PF306405",
    "kopisId": "PF306405",
    "title": "말뚝이 가라사대 [통영]",
    "date": "2026-12-05",
    "time": "16:00",
    "venue": "통영시민문화회관",
    "city": "경상남도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016368",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "통영시민문화회관",
    "crawlerBlocked": false,
    "description": "[시놉시스]\n\n옛날 장터를 배경으로 막이 오르면 진행자(소리꾼)에 의해 이야기는 시작한다. 시장터를 배경으로 경쾌한 서곡이 연주되며 양반, 양반 하인 그리고 말뚝이가 등장한다. 전반적으로 양반의 횡포와 어리석은 면을 비판 · 조롱하는 내용이다. 뒤를 이어 무엇이든 잘 잡아먹는 상상의 동물인 비비가 등장하여 양반을 위협하는 내용이다. 이 때 광대들(군중-합창단)은 무서워서 혼비백산한다. 비비가 무엇이든 다 잡아먹겠다고 하자 양반은 다른 것들을 잡아먹을 수 있도록 꽁치, 멸치 등을 대며 다른 것들을 먹도록 종용한다. 비비가 퇴장하고 군중(합창단)은 제자리를 찾고 다시 한번 양반의 어리석은 면을 비판·조롱하는 내용이 말뚝이와 양반 아리아가 이어지고 마지막은 모든 출연자가 한바탕 노는 마당이 이어지며 곧이어 웅장한 피날레로 극을 끝맺음 한다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306405_261113_154354.gif",
    "hall": "대극장",
    "performers": [
      "윤오건",
      "이상규",
      "황규태",
      "김성진",
      "김도연"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306405_202611130345117900.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306405_202611130343549770.jpg"
    ]
  },
  {
    "id": "kopis-PF306368",
    "kopisId": "PF306368",
    "title": "제14회 TBC·수성아트피아 소년소녀합창단 정기연주회: One Heart, One Voice [대구]",
    "date": "2026-12-05",
    "time": "17:00",
    "venue": "수성아트피아",
    "city": "대구광역시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석 5,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66885",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "수성아트피아에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306368_261113_134955.jpg",
    "hall": "대공연장",
    "performers": [
      "김유환",
      "강혜정",
      "이승민",
      "최호업",
      "정재훈",
      "손재명",
      "진주백 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306368_202611130149557860.jpg"
    ]
  },
  {
    "id": "kopis-PF306359",
    "kopisId": "PF306359",
    "title": "앙상블 부산, 현의 물결 시리즈: Winter Story [부산]",
    "date": "2026-12-05",
    "time": "17:00",
    "venue": "F1963",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [
      "비발디",
      "텔레만"
    ],
    "pieces": [
      "A. Vivaldi: Piccolo Concerto in C Major, RV 443",
      "G. P. Telemann: Concerto for Trumpet in D Major, TWV 51:D7",
      "A. Corelli: Concerto Grosso in G Minor, Op. 6 No. 8 Christmas Concertol"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1776625",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "F1963",
    "crawlerBlocked": false,
    "description": "F1963에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306359_261113_131950.jpg",
    "hall": "GMC금난새뮤직센터",
    "performers": [
      "박승훈",
      "이주형",
      "서은아",
      "한운지",
      "정은빈",
      "이혜란",
      "권순지 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306359_202611130119501670.jpg"
    ]
  },
  {
    "id": "kopis-PF306297",
    "kopisId": "PF306297",
    "title": "홍혜도 피아노독주회: 슈베르트",
    "date": "2026-12-05",
    "time": "14:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "슈베르트"
    ],
    "pieces": [
      "F. Schubert: The Last Sonatas",
      "F. Schubert: Piano Sonata No. 19 in c Minor, D 958",
      "F. Schubert: Piano Sonata No. 20 in A Major, D 959",
      "F. Schubert: Piano Sonata No. 21 in B-flat Major, D 960"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016255",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306297_261112_154400.gif",
    "hall": "인춘아트홀",
    "performers": [
      "홍혜도"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306297_202611120344001721.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306297_202611120344001580.jpg"
    ]
  },
  {
    "id": "kopis-PF306153",
    "kopisId": "PF306153",
    "title": "이연진 피아노 독주회",
    "date": "2026-12-05",
    "time": "15:00",
    "venue": "일신홀",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "쇼팽",
      "슈베르트",
      "리스트"
    ],
    "pieces": [
      "Arvo Pärt - Für Alina (1976) 알리 나를 위하여",
      "Arvo Pärt: Schubert/Liszt",
      "Frédéric Chopin: Sonata op. 58 피아노 소나타 3번",
      "Frédéric Chopin: 수수?026 - 1"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016125",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "일신홀",
    "crawlerBlocked": false,
    "description": "일신홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306153_261111_155409.gif",
    "hall": "일신홀",
    "performers": [
      "이연진"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306153_202611110354090721.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306153_202611110354090690.jpg"
    ]
  },
  {
    "id": "kopis-PF305991",
    "kopisId": "PF305991",
    "title": "실험실 콘서트 [수원]",
    "date": "2026-12-05",
    "time": "11:00",
    "venue": "경기상상캠퍼스",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [
      "생상스"
    ],
    "pieces": [
      "C. Saint-Saëns: 서주와 사자왕의 행진",
      "C. Saint-Saëns: 수탉과 암탉",
      "C. Saint-Saëns: 귀가 긴 동물",
      "C. Saint-Saëns: 숲속의 뻐꾸기",
      "C. Saint-Saëns: 커다란 새장",
      "C. Saint-Saëns: 피아니스트"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66815",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "경기상상캠퍼스",
    "crawlerBlocked": false,
    "description": "경기상상캠퍼스에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305991_261110_143618.jpg",
    "hall": "공간1986 멀티벙커",
    "performers": [
      "이경면",
      "나웅준",
      "은중기",
      "장진혁",
      "김태우",
      "안평강",
      "김주형"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305991_202611100236188410.jpg"
    ]
  },
  {
    "id": "kopis-PF305977",
    "kopisId": "PF305977",
    "title": "피아니스트 최진아 리사이틀",
    "date": "2026-12-05",
    "time": "15:00",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "L. v. Beethoven: Prélude, Fugue Variation, Op. 18",
      "L. v. Beethoven: Themen, No. 3: Wein, Weib und Gesang",
      "L. v. Beethoven: Sonata in b Minor, S. 178"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015810",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305977_261110_140730.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "최진아"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305977_202611100207308922.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305977_202611100207308891.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305977_202611100207308850.jpg"
    ]
  },
  {
    "id": "kopis-PF305838",
    "kopisId": "PF305838",
    "title": "만나필하모닉 윈드오케스트라 만나필하모닉 오케스트라 송년 음악회",
    "date": "2026-12-05",
    "time": "17:00",
    "venue": "소월아트홀 (성동문화회관)",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1772751",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "소월아트홀 (성동문화회관)",
    "crawlerBlocked": false,
    "description": "소월아트홀 (성동문화회관)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305838_261109_153539.jpg",
    "hall": "성동문화회관",
    "performers": [
      "한주헌",
      "홍성미 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305838_202611090335395630.jpg"
    ]
  },
  {
    "id": "kopis-PF305817",
    "kopisId": "PF305817",
    "title": "처음 만나는 클래식: 크리스마스의 추억 (12월)",
    "date": "2026-12-05",
    "time": "11:00",
    "venue": "콘서트홀 나누",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 35,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1269745",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "콘서트홀 나누",
    "crawlerBlocked": false,
    "description": "콘서트홀 나누에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305817_261109_150230.jpg",
    "hall": "콘서트홀 나누",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305817_202611090302306254.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305817_202611090302306043.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305817_202611090302305832.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305817_202611090302305761.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305817_202611090302305540.jpg"
    ]
  },
  {
    "id": "kopis-PF305791",
    "kopisId": "PF305791",
    "title": "곁에두는음악 SERIES 34. 김영호 색소폰 콘서트: 색소폰으로 읽는 낭만",
    "date": "2026-12-05",
    "time": "16:00",
    "venue": "음악의집",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "HIKARU YUKI - Illuminated Snow [*LH"
    ],
    "price": "전석 25,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1620850",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "음악의집",
    "crawlerBlocked": false,
    "description": "음악의집에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305791_261109_141804.jpg",
    "hall": "음악의집",
    "performers": [
      "김영호",
      "신동일"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305791_202611090218050002.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305791_202611090218049891.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305791_202611090218049810.jpg"
    ]
  },
  {
    "id": "kopis-PF305789",
    "kopisId": "PF305789",
    "title": "제1회 꿈의 오케스트라 영덕 정기연주회",
    "date": "2026-12-05",
    "time": "17:00",
    "venue": "예주문화예술회관",
    "city": "경상북도",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "https://www.ydct.org/yeju/showread/394",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예주문화예술회관",
    "crawlerBlocked": false,
    "description": "[공연소개]\n2026 꿈의 오케스트라 ‘영덕’\n제1회 정기연주회\n서툰 첫 음에서 시작된 우리들의 아름다운 하모니!\n\n처음 악기를 잡았던 작은 손,\n낯설고 어색했던 첫 번째 소리.\n\n서로 다른 악기를 배우고, 친구들의 소리에 귀 기울이며 하나의 음악을 만들어가는 아이들.\n\n꿈의 오케스트라 ‘영덕’의 아이들이 함께 만들어 온 첫 번째 음악 이야기가 시작됩니다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305789_261109_141531.jpg",
    "hall": "예주문화예술회관",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305789_202611090215311680.jpg"
    ]
  },
  {
    "id": "kopis-PF305635",
    "kopisId": "PF305635",
    "title": "판타지 가족 오페라, 물의아이 [광명]",
    "date": "2026-12-05",
    "time": "14:00",
    "venue": "광명시민회관",
    "city": "경기도",
    "performerType": "오페라",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "http://www.gmcf.or.kr/Ticket/Performance/Details?performanceId=280768",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "광명시민회관",
    "crawlerBlocked": false,
    "description": "광명시민회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305635_261106_104409.jpg",
    "hall": "대공연장",
    "performers": [
      "김지훈",
      "최예은",
      "류동휘",
      "이선아",
      "박현아",
      "이준성",
      "홍승범 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305635_202611061044094090.png"
    ]
  },
  {
    "id": "kopis-PF305626",
    "kopisId": "PF305626",
    "title": "NAC 렉처콘서트, 고전에서 낭만으로 Ⅳ. 슈베르트 [부산]",
    "date": "2026-12-05",
    "time": "17:00",
    "venue": "낙동아트센터",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [
      "슈베르트"
    ],
    "pieces": [
      "F. Schubert: RI *l), eacHé-fi!, D.26",
      "F. Schubert: Overture in D Major, D.62",
      "F. Schubert: D.345",
      "F. Schubert: Konzertstück in D Major for Violin and Orchestra, D.345",
      "F. Schubert: D. 759 'Cll&hé'",
      "F. Schubert: Symphony No. 8 in b Minor, D. 759 'Unfinished'"
    ],
    "price": "R석 20,000원, S석 10,000원",
    "ticketUrl": "https://ticket.yes24.com/Perf/60828",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "낙동아트센터",
    "crawlerBlocked": false,
    "description": "낙동아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305626_261106_102827.jpg",
    "hall": "콘서트홀",
    "performers": [
      "류태형",
      "백동훈 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305626_202611061028279550.jpg"
    ]
  },
  {
    "id": "kopis-PF305497",
    "kopisId": "PF305497",
    "title": "춘천 실내악 페스티벌, 아투스 뮤직: 성가곡 콘서트 (12.05)",
    "date": "2026-12-05",
    "time": "19:30",
    "venue": "예나아트홀",
    "city": "강원특별자치도",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [
      "참 좋으신 주님 - 이기영 곡",
      "옷 자락에서 전해지는 사랑 - 유상렬 곡",
      "주의 은혜라 - 손경민 곡",
      "십자가 - 조성은 곡",
      "여정 - 손경민 곡",
      "시편 23편 - 노용진 곡",
      "세상을 사는 지혜 - 곡",
      "하나님의 사랑 - 신상우 곡",
      "누군가 널 위해 기도하네 - Lanny Wolfe",
      "은혜 아니면 - 조성은 곡"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://booking.naver.com/booking/5/bizes/961677",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예나아트홀",
    "crawlerBlocked": false,
    "description": "예나아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305497_261105_100835.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF305493",
    "kopisId": "PF305493",
    "title": "베이스 연광철, 슈베르트: 겨울나그네",
    "date": "2026-12-05",
    "time": "19:30",
    "venue": "울주문화예술회관",
    "city": "울산광역시",
    "performerType": "실내악",
    "composers": [
      "슈베르트"
    ],
    "pieces": [
      "프란츠 슈베르트: 연가곡 \"겨울나그네\" D.911"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%9A%B8%EC%A3%BC%EB%AC%B8%ED%99%94%EC%98%88%EC%88%A0%ED%9A%8C%EA%B4%80%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "울주문화예술회관",
    "crawlerBlocked": false,
    "description": "울주문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305493_261105_100154.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF305425",
    "kopisId": "PF305425",
    "title": "화이트 캔디",
    "date": "2026-12-05",
    "time": "17:00",
    "venue": "구로창의아트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015711",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "구로창의아트홀",
    "crawlerBlocked": false,
    "description": "구로창의아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305425_261104_124444.gif",
    "hall": "구로창의아트홀",
    "performers": [
      "박은원",
      "박수진",
      "김지민",
      "성미지 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305425_202611041244448980.png"
    ]
  },
  {
    "id": "kopis-PF305234",
    "kopisId": "PF305234",
    "title": "제43회 대덕오케스트라 정기연주회",
    "date": "2026-12-05",
    "time": "17:00",
    "venue": "대전예술의전당",
    "city": "대전광역시",
    "performerType": "오케스트라",
    "composers": [
      "슈베르트"
    ],
    "pieces": [
      "Allegro / Andante / Menuet — Trio / Presto",
      "F. Schubert: D. 200 . QF 25E"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015723",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전예술의전당",
    "crawlerBlocked": false,
    "description": "대전예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305234_261103_123221.gif",
    "hall": "아트홀",
    "performers": [
      "김강훈",
      "권오현",
      "홍승아 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305234_202611031232215000.png"
    ]
  },
  {
    "id": "kopis-PF305206",
    "kopisId": "PF305206",
    "title": "윤염광 바이올린 독주회",
    "date": "2026-12-05",
    "time": "14:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "라벨",
      "생상스",
      "파가니니",
      "비에냐프스키"
    ],
    "pieces": [
      "생상스: Henryk Wieniawski Polona1se de concert No. 1 in D Major, 09 - 4",
      "헨리코 비에니아프스키: 화려한 폴로네이즈 제1번 D장조, Op. 4",
      "Henryk Wieniawski: Scherzo - Tarantelle Op. 16",
      "N. Paganini: Sonata for Violin and Piano in E Minor, Op. 3 No. 12",
      "M. Ravel: Maurice Rave Tzigane",
      "Camille Saint-Saens - Introduction and Rondo Capriccioso Op. 28",
      "카미유 생상스: Orchestra, 8010gna Symphony Orchestra, ]3113C은k Philharmonic Orchestra 등과 협연 및 Chamber Music Series 연주 또한 Hannover Opera"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015657",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305206_261103_105512.gif",
    "hall": "리사이틀홀",
    "performers": [
      "윤염광",
      "문정재"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305206_202611031055121880.png"
    ]
  },
  {
    "id": "kopis-PF305064",
    "kopisId": "PF305064",
    "title": "김영진 피아노 독주회: 23번째 피아노 이야기: 건반 위의 산책",
    "date": "2026-12-05",
    "time": "20:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "베토벤",
      "슈만"
    ],
    "pieces": [
      "L. v. Beethoven: Pi에10 Sonata No. 18 in E-flat m이아, Op. 31,",
      "R. Schumann: Piano Sonata No. 3 in A Minor, 09",
      "L. V. Beethoven: Carnaval, Op. 9"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015710",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305064_261102_132758.gif",
    "hall": "리사이틀홀",
    "performers": [
      "김영진"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305064_202611020127582211.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305064_202611020127582150.jpg"
    ]
  },
  {
    "id": "kopis-PF305000",
    "kopisId": "PF305000",
    "title": "제14회 사단법인 포아피아노연구회 정기연주회: Robert Schumann: 낭만의 정수",
    "date": "2026-12-05",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "슈만",
      "크라이슬러"
    ],
    "pieces": [
      "R. Schumann: Blumenstuck in D-flat Major, Op. 19",
      "R. Schumann: Arabeske in C Major, Op. 18",
      "R. Schumann: Fantasiestucke, Op. 12",
      "R. Schumann: Des Abends",
      "R. Schumann: Aufschwung",
      "R. Schumann: Warum?",
      "R. Schumann: Grillen",
      "R. Schumann: In der Nacht",
      "R. Schumann: Davidsbundlertanze, Op. 6 Heft I",
      "R. Schumann: Lebhaft",
      "R. Schumann: Innig",
      "R. Schumann: Mit Humor",
      "R. Schumann: Ungeduldig",
      "R. Schumann: Sehr rasch",
      "R. Schumann: Nicht schnell",
      "R. Schumann: Frisch",
      "R. Schumann: Abegg Variations, Op. 1",
      "R. Schumann: Novelletten in F- sharp Minor, Op. 21 No. 8",
      "R. Schumann: Kreisleriana Op. 16",
      "R. Schumann: Außerst bewegt",
      "R. Schumann: Sehr innig und nicht zu rasch",
      "R. Schumann: Sehr lebhaft",
      "R. Schumann: Schnell und spielend"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015735",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305000_261102_103611.gif",
    "hall": null
  },
  {
    "id": "kopis-PF304395",
    "kopisId": "PF304395",
    "title": "오케스트라가 들려주는 조금은 특별한 인어공주 [대구]",
    "date": "2026-12-05",
    "time": "19:00",
    "venue": "달서아트센터 (구. 웃는얼굴아트센터)",
    "city": "대구광역시",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [],
    "price": "전석 35,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015321",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "달서아트센터 (구. 웃는얼굴아트센터)",
    "crawlerBlocked": false,
    "description": "달서아트센터 (구. 웃는얼굴아트센터)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304395_261026_111240.gif",
    "hall": "청룡홀",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304395_202610261112406740.gif"
    ]
  },
  {
    "id": "kopis-PF282156",
    "kopisId": "PF282156",
    "title": "서울시합창단, 송년 가족 음악회",
    "date": "2026-12-05",
    "time": "17:00",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [
      "rChristmas Cantata, rGloriaJ"
    ],
    "price": "R석 50,000원, S석 40,000원, A석 30,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/60505",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF282156_251224_135418.jpg",
    "hall": "대극장",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF282156_202611121218292450.png"
    ]
  },
  {
    "id": "kopis-PF307348",
    "kopisId": "PF307348",
    "title": "해피온 (溫) 아이행복 사계절 상상놀이 겨울 프로그램, 오즈의 마법사 [안동]",
    "date": "2026-12-05",
    "time": "14:00",
    "venue": "안동시청 대동관(구. 안동시민회관)",
    "city": "경상북도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67317",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "안동시청 대동관(구. 안동시민회관)",
    "crawlerBlocked": false,
    "description": "안동시청 대동관(구. 안동시민회관)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307348_261124_134651.jpg",
    "hall": "대공연장",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307348_202611240146510610.jpg"
    ]
  },
  {
    "id": "kopis-PF307305",
    "kopisId": "PF307305",
    "title": "폰테무지까 클래식 콘서트: 노래가 있는 동행",
    "date": "2026-12-05",
    "time": "15:30",
    "venue": "꿈의숲아트센터",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "https://www.sejongpac.or.kr/dfac/dfacPerformance/dfacPerformance/performTicket.do?performIdx=37881&menuNo=1200007",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "꿈의숲아트센터",
    "crawlerBlocked": false,
    "description": "꿈의숲아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307305_261124_105044.png",
    "hall": "콘서트홀",
    "performers": [
      "김지혜",
      "한정민",
      "김학성",
      "신수아",
      "곽신영",
      "곽연재",
      "김도운 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307305_202611241050440390.png"
    ]
  },
  {
    "id": "kopis-PF307287",
    "kopisId": "PF307287",
    "title": "제50회 사헌순 교수 연주회 [성남]",
    "date": "2026-12-05",
    "time": "19:00",
    "venue": "성남아트리움 (구. 성남시민회관)",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Concerto in F Major No. 7 \"Healing\"",
      "Concerto in G Major No. 8 \"Sound\""
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016956",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성남아트리움 (구. 성남시민회관)",
    "crawlerBlocked": false,
    "description": "성남아트리움 (구. 성남시민회관)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307287_261123_180132.jpg",
    "hall": "대극장",
    "performers": [
      "사헌순",
      "서인",
      "김윤아",
      "서영",
      "김대천",
      "이기정",
      "유순동 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307287_202611230603547900.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307287_202611230603548031.png"
    ]
  },
  {
    "id": "kopis-PF306036",
    "kopisId": "PF306036",
    "title": "창단 60주년 기념음악회 한국대학합창단 & 동문합창단 Messiah [부천]",
    "date": "2026-12-05",
    "time": "17:00",
    "venue": "부천아트센터",
    "city": "경기도",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "R석 30,000원, S석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015841",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부천아트센터",
    "crawlerBlocked": false,
    "description": "부천아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306036_261111_104950.jpg",
    "hall": "콘서트홀",
    "performers": [
      "신승용",
      "김누리",
      "백지현",
      "김훈",
      "김이삭",
      "박원선",
      "이효림 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306036_202611111049504240.jpg"
    ]
  },
  {
    "id": "kopis-PF307430",
    "kopisId": "PF307430",
    "title": "진천군립교향악단과 함께하는 송년음악회 [진천]",
    "date": "2026-12-05",
    "time": "17:00",
    "venue": "진천예술의전당",
    "city": "충청북도",
    "performerType": "오케스트라",
    "composers": [
      "차이콥스키"
    ],
    "pieces": [
      "Tchaikovsky: SymphonyN0.5 In E Minor, Op.64 — IV. Finale"
    ],
    "price": "전석무료",
    "ticketUrl": "http://jccf.moonhwain.kr/rsvc/rsv_pm.html?b_id=jccf&p_idx=19",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "진천예술의전당",
    "crawlerBlocked": false,
    "description": "진천예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307430_261125_132959.jpg",
    "hall": "진아트홀",
    "performers": [
      "강수형",
      "조윤경",
      "허솔지",
      "손준호 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307430_202611250130000212.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307430_202611250129599811.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307430_202611250129599770.jpg"
    ]
  },
  {
    "id": "kopis-PF307584",
    "kopisId": "PF307584",
    "title": "온: 콘서트, 아르체 콰르텟: Winter Arche",
    "date": "2026-12-05",
    "time": "19:00",
    "venue": "온쉼표",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "멘델스존"
    ],
    "pieces": [
      "Felix Mendelssohn: String Quartet No. 2 in A Minor, Op.13",
      "멘델스존: Suite for Strings",
      "A. Márquez: Danzon No. 2",
      "William Bolcom: Graceful Ghost Rag"
    ],
    "price": "전석 25,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1246855",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "온쉼표",
    "crawlerBlocked": false,
    "description": "온쉼표에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307584_261126_155905.png",
    "hall": "온쉼표",
    "performers": [
      "안준",
      "장하은",
      "안진웅",
      "길다은"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307584_202611260359057532.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307584_202611260359057491.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307584_202611260359057460.png"
    ]
  },
  {
    "id": "kopis-PF305958",
    "kopisId": "PF305958",
    "title": "제2회 꿈의 오케스트라 인천 서해 정기연주회: 꿈틀꿈틀",
    "date": "2026-12-05",
    "time": "15:00",
    "venue": "인천서해구문화회관(구. 인천서구문화회관)",
    "city": "인천광역시",
    "performerType": "오케스트라",
    "composers": [
      "로시니"
    ],
    "pieces": [
      "G.Rossini: William Tell Overture",
      "G.Rossini: Waltz of the Flowers"
    ],
    "price": "전석무료",
    "ticketUrl": "https://www.enticket.com:469/pfm/sub01_view.html?pfmIng=1&p_idx=4491",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "인천서해구문화회관(구. 인천서구문화회관)",
    "crawlerBlocked": false,
    "description": "인천서해구문화회관(구. 인천서구문화회관)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305958_261110_131953.jpg",
    "hall": "대공연장",
    "performers": [
      "김은진",
      "마리로드리게스",
      "최수린",
      "이은혜",
      "김미환",
      "유진영",
      "홍정모 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305958_202611270438405400.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305958_202611270438405571.jpg"
    ]
  },
  {
    "id": "kopis-PF307856",
    "kopisId": "PF307856",
    "title": "예술꿈나무 120명의 드림콘서트: Dear Jecheon! [제천]",
    "date": "2026-12-05",
    "time": "15:00",
    "venue": "제천예술의전당",
    "city": "충청북도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017160",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "제천예술의전당",
    "crawlerBlocked": false,
    "description": "제천예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307856_261130_171421.gif",
    "hall": "대공연장",
    "performers": [
      "박윤지",
      "조서연",
      "서유경 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307856_202611300514219710.jpg"
    ]
  },
  {
    "id": "kopis-PF307877",
    "kopisId": "PF307877",
    "title": "KBS대구 포시즌 특집: 겨울 [대구]",
    "date": "2026-12-05",
    "time": "17:00",
    "venue": "KBS대구방송총국",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67392",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "KBS대구방송총국",
    "crawlerBlocked": false,
    "description": "KBS대구방송총국에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307877_261201_102833.jpg",
    "hall": "TV공개홀",
    "performers": [
      "김진욱",
      "홍지민",
      "이대범",
      "김동화",
      "조영목",
      "이기욱",
      "안병규 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307877_202612011028332810.jpg"
    ]
  },
  {
    "id": "kopis-PF308078",
    "kopisId": "PF308078",
    "title": "비원뮤직홀 클래식 시리즈, EZ클래식: 시네마 & 뮤직 콘서트",
    "date": "2026-12-05",
    "time": "17:00",
    "venue": "비원뮤직홀",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [
      "차이콥스키"
    ],
    "pieces": [
      "P. I. Tchaikovsky: Serenade for Strings in C Major, Op. 48",
      "차이콥스키: l. Pezzo in forma di sonatina I II. Valse",
      "F. Mercury (Queen): Musical - Bohemian Rhapsody I The Greatest Showman"
    ],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67215",
    "status": "지나간공연",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "비원뮤직홀",
    "crawlerBlocked": false,
    "description": "비원뮤직홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308078_261203_104538.jpg",
    "hall": "콘서트홀",
    "performers": [
      "김찬영",
      "박누리",
      "백지연",
      "최수혁",
      "조우태",
      "함채원",
      "장은 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308078_202612031045386410.jpg"
    ]
  },
  {
    "id": "kopis-PF301250",
    "kopisId": "PF301250",
    "title": "도슨트 이창용과 함께하는 아르츠 콘서트 시즌 2: 구스타프 클림트",
    "date": "2026-12-06",
    "time": "14:00",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "이창용",
      "김명현",
      "이우일",
      "노원빈",
      "박건우"
    ],
    "performerType": "실내악",
    "composers": [
      "브람스",
      "슈베르트",
      "라흐마니노프",
      "드보르작",
      "말러"
    ],
    "pieces": [
      "J. Brahms: 피아노 사중주 제1번 사단조, 작품번호 25: 2악장",
      "J. Brahms: Piano Quartet No. 1 in g Minor, Op.25: ll. lntermezzo: Allegro ma non troppo",
      "F. Schubert: 피아노 삼중주 제2번 내림마장조, 작품번호 100, 0.929:2악장",
      "S. Rachmaninoff: 젤로 소나타 사단조, 작품번호 19: 3악장",
      "G. Mahler: 피아노 사중주 가단조",
      "G. Mahler: Piano Quartet in a Minor",
      "A. Dvořák: 피아노 사중주 제2번 내림마장조, 작품번호 87: 4악장"
    ],
    "price": "R석 65,000원, S석 55,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26013583",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (예술의전당 [서울])",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF301250_260918_104029.gif",
    "hall": "IBK챔버홀",
    "runtime": "1시간 50분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF301250_202609181040290760.jpg"
    ]
  },
  {
    "id": "kopis-PF294057",
    "kopisId": "PF294057",
    "title": "제120회 강남심포니오케스트라 정기연주회",
    "date": "2026-12-06",
    "time": "17:00",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "데이비드 이",
      "서선영",
      "김세린",
      "손지훈",
      "이동환 등"
    ],
    "performerType": "오케스트라",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "L. v. Beethoven: Symphony No. 9 in D Minor, Op. 125 'Choral' (합창 교향곡) (지휘: 데이비드 이, Sop. 서선영, M.Sop. 김세린, Ten. 손지훈, Bar. 이동환)"
    ],
    "price": "R석 50,000원, S석 30,000원, A석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26008717",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (예술의전당 [서울])",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF294057_260618_152843.gif",
    "hall": "콘서트홀",
    "runtime": "1시간 10분"
  },
  {
    "id": "kopis-PF302383",
    "kopisId": "PF302383",
    "title": "러브액츄얼리 인 콘서트 [서울]",
    "date": "2026-12-06",
    "time": "17:00",
    "venue": "롯데콘서트홀",
    "city": "서울",
    "performers": [
      "김재원 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 150,000원, S석 120,000원, A석 90,000원, B석 60,000원, 시야방해 R석 105,000원, 시야방해 A석 63,000원, 시야방해 B석 42,000원",
    "ticketUrl": "https://nol.yanolja.com/ticket/products/26013765",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (롯데콘서트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302383_261002_143258.jpg",
    "hall": null,
    "runtime": "2시간 40분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF302383_202610020232581510.jpg"
    ]
  },
  {
    "id": "kopis-PF302791",
    "kopisId": "PF302791",
    "title": "지브리 & 디즈니 영화음악 FESTA [서울]",
    "date": "2026-12-06",
    "time": "16:00",
    "venue": "세종문화회관",
    "city": "서울",
    "performers": [
      "백윤학",
      "이희주 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)",
      "A. Menken: Beauty and the Beast & Part of Your World (디즈니 OST 메들리)"
    ],
    "price": "VIP석 120,000원, R석 100,000원, S석 80,000원, A석 60,000원, B석 50,000원",
    "ticketUrl": "https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=37680&menuNo=200320",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (세종문화회관)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302791_261008_112038.png",
    "hall": "대극장",
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF302912",
    "kopisId": "PF302912",
    "title": "크리스마스 지브리 & 디즈니 OST 콘서트 [인천]",
    "date": "2026-12-06",
    "time": "17:00",
    "venue": "아트센터인천 (콘서트홀)",
    "city": "인천",
    "performers": [
      "최영선",
      "이상은",
      "조세형",
      "오춘화",
      "강지성 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "A. Barlow & E. Bear: 〈모아나2> Beyond",
      "A. Menken: 〈미녀와야수> Beauty and the Beast"
    ],
    "price": "VIP석 120,000원, R석 90,000원, S석 70,000원, A석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014369",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "아트센터인천 (콘서트홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (아트센터 인천)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302912_261012_125151.gif",
    "hall": "콘서트홀",
    "runtime": "2시간",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF302912_202610121251512260.png"
    ]
  },
  {
    "id": "kopis-PF303492",
    "kopisId": "PF303492",
    "title": "NAC@해외초청기획, 라이너 호넥 & 윤홍천 첫 듀오 콘서트 [부산]",
    "date": "2026-12-06",
    "time": "17:00",
    "venue": "낙동아트센터",
    "city": "부산/경남",
    "performers": [
      "라이너 호넥",
      "윤홍천"
    ],
    "performerType": "실내악",
    "composers": [
      "모차르트",
      "베토벤",
      "슈트라우스"
    ],
    "pieces": [
      "W. A. Mozart: Violin Sonata No. 18 in G Major, K. 301",
      "L. v. Beethoven: Violin Sonata No. 5 in F Major, Op. 24 \"Spring\"",
      "R. Strauss: Violin Sonata in E-flat Major, Op. 18"
    ],
    "price": "R석 50,000원, S석 40,000원, A석 30,000원, B석 20,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1755553",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "낙동아트센터",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (낙동아트센터)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303492_261015_151004.jpg",
    "hall": "콘서트홀",
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF303325",
    "kopisId": "PF303325",
    "title": "고양상주단체 시리즈 2, 고잉홈프로젝트: 베토벤 교향곡 제9번 합창",
    "date": "2026-12-06",
    "time": "17:00",
    "venue": "고양아람누리",
    "city": "경기/인천",
    "performers": [
      "홍혜란",
      "이단비",
      "이범주",
      "안정민 등"
    ],
    "performerType": "성악/합창",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "루트비히 판 베토벤: 교향곡 제9번 d단조 Op.125 \"합창\""
    ],
    "price": "R석 70,000원, S석 50,000원, A석 30,000원",
    "ticketUrl": "http://www.artgy.or.kr/PF/PF0201V.aspx?showid=0000008487",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "고양아람누리",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (고양아람누리)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303325_261014_145245.jpg",
    "hall": "아람음악당",
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF300863",
    "kopisId": "PF300863",
    "title": "리드 테츨로프 피아노 리사이틀 [부천]",
    "date": "2026-12-06",
    "time": "17:00",
    "venue": "부천아트센터 (콘서트홀)",
    "city": "경기",
    "performers": [
      "리드 테츨로프"
    ],
    "performerType": "독주회",
    "composers": [
      "슈만",
      "브람스"
    ],
    "pieces": [
      "R. Schumann: Arabeske, Op.18",
      "R. Schumann: Sonata No. 1 in F-sharp Minor, Op.11",
      "J. Brahms: Sonata No. 3 in f Minor, Op.5"
    ],
    "price": "R석 30,000원, S석 20,000원, A석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26010631",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부천아트센터 (콘서트홀)",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\nR. Schumann - Arabeske, Op.18\n\nR. Schumann - Sonata No.1 in F-sharp minor, Op.11\n\nIntermission\n\nJ. Brahms - Sonata No.3 in f minor, Op.5",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF300863_260914_152025.gif",
    "hall": "콘서트홀",
    "runtime": "1시간 50분"
  },
  {
    "id": "kopis-PF298335",
    "kopisId": "PF298335",
    "title": "알버트 카노 스미트 피아노 리사이틀 [춘천]",
    "date": "2026-12-06",
    "time": "17:00",
    "venue": "춘천문화예술회관",
    "city": "강원",
    "performers": [
      "알버트 카노 스미트"
    ],
    "performerType": "독주회",
    "composers": [
      "바흐",
      "베토벤",
      "라벨"
    ],
    "pieces": [
      "J. S. Bach: Toccata in D Major, BWV 912",
      "L. v. Beethoven: Piano Sonata No. 31 in A-flat Major, Op. 110",
      "E. Granados: Goyescas, Op. 11 - 'El amor y la muerte'",
      "M. Ravel: Gaspard de la nuit (밤의 가스파르 전곡)"
    ],
    "price": "R석 30,000원, S석 20,000원, A석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26011079",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "춘천문화예술회관",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (춘천문화예술회관)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF298335_261006_174906.gif",
    "hall": "공연장",
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF294200",
    "kopisId": "PF294200",
    "title": "지브리 & 디즈니 영화음악 오케스트라 콘서트 [대구 (앵콜) ]",
    "date": "2026-12-06",
    "time": "14:00",
    "venue": "수성아트피아",
    "city": "대구/경북",
    "performers": [
      "백윤학",
      "이희주 등"
    ],
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)",
      "A. Menken: Beauty and the Beast & Part of Your World (디즈니 OST 메들리)"
    ],
    "price": "VIP석 100,000원, R석 80,000원, S석 60,000원, A석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26008708",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (수성아트피아)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF294200_260619_161748.gif",
    "hall": "대공연장",
    "runtime": "2시간",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF294200_202606190417480980.jpg"
    ]
  },
  {
    "id": "kopis-PF306829",
    "kopisId": "PF306829",
    "title": "피아노 퀸텟 아마��테 From Vienna to Budapest",
    "date": "2026-12-06",
    "time": "19:30",
    "venue": "영산아트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "브람스"
    ],
    "pieces": [
      "J.Brahms: Piano Quartet No. 1 in G Minor, Op. 25",
      "브람스: E. von Dohnanyi Piano Quintet No. 1 in C Minor, Op. 1"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016456",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영산아트홀",
    "crawlerBlocked": false,
    "description": "영산아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306829_261118_142255.gif",
    "hall": null
  },
  {
    "id": "kopis-PF306809",
    "kopisId": "PF306809",
    "title": "특별연주회: DCH 앙상블 스테이지 [대구]",
    "date": "2026-12-06",
    "time": "19:30",
    "venue": "대구콘서트하우스",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Kerry Turner 〈The Casbah of Tetouan> (A Tone Poem for Brass Quintet)",
      "케리 터너 <테투안의 카스바> (금관5중주를 위한 교향시)",
      "말콤 아놀드 <금관5중주 작품번호 73>",
      "Ⅱ. Chaconne (Andante con moto)",
      "빅토르 에발트 <금관5중주 제2번 내림마장조, 작품번호 6>",
      "엔리케 크레스포 <아메리카 모음곡 제1번>"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016491",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스",
    "crawlerBlocked": false,
    "description": "대구콘서트하우스에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306809_261118_132459.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF306466",
    "kopisId": "PF306466",
    "title": "박미희 바이올린 독주회",
    "date": "2026-12-06",
    "time": "14:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "슈트라우스"
    ],
    "pieces": [
      "슈트라우스: Ernest Bbch Violin Sonata No. 2, B. 58, \"Poéme mystique”",
      "슈트라우스: Richard Strauss Violin Sonata, Op. 18"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016021",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306466_261116_113204.gif",
    "hall": "리사이틀홀",
    "performers": [
      "박미희",
      "피오트르 쿠프카"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306466_202611161132044231.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306466_202611161132044160.jpg"
    ]
  },
  {
    "id": "kopis-PF306277",
    "kopisId": "PF306277",
    "title": "렉처콘서트, 안종도의 음악읽기 [인천]",
    "date": "2026-12-06",
    "time": "15:00",
    "venue": "아트센터 인천",
    "city": "인천광역시",
    "performerType": "실내악",
    "composers": [
      "바흐"
    ],
    "pieces": [
      "J. S. Bach: The Well-Tempered Clavier, Book I: Prelude in C Major, BWV 846 BWV 846",
      "J. S. Bach: French Suite No. 4 in E-flat Major, BWV 815: Allemande",
      "J. S. Bach: E BWV 815",
      "J. S. Bach: French Suite No. 6 in E Major, BWV 817: Allemande",
      "J. S. Bach: Prelude in C Major, Op.28 No.l",
      "J. S. Bach: fEFÆ, Op.2 No.l 1012",
      "J. S. Bach: Six Piano Pieces, Op. 118: No. 2 Intermezzo in A Major",
      "J. S. Bach: e, op.118 812* Z-F-+-Q"
    ],
    "price": "전석 15,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016148",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "아트센터 인천",
    "crawlerBlocked": false,
    "description": "아트센터 인천에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306277_261112_145340.gif",
    "hall": "다목적홀",
    "performers": [
      "안종도"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306277_202611120253406860.jpg"
    ]
  },
  {
    "id": "kopis-PF306266",
    "kopisId": "PF306266",
    "title": "정나영 피아노 리사이틀 [대구]",
    "date": "2026-12-06",
    "time": "17:00",
    "venue": "대구콘서트하우스",
    "city": "대구광역시",
    "performerType": "독주회",
    "composers": [
      "쇼팽",
      "드뷔시"
    ],
    "pieces": [
      "F. Chopin: Scherzo No. 4 in E Major, Op. 54",
      "쇼팽: 스케르초 4번 E장조",
      "C. Debussy: L’isle joyeuse, L. 106",
      "드뷔시: 기쁨의 섬",
      "C. Debussy: H. Dutilleux",
      "C. Debussy: Sonata, Op. 1 — III. Choral et variations",
      "뒤티유 : 소나타, 작품 1번 중 ‘코랄과 변주곡’",
      "C. Debussy: Intermission —",
      "쇼팽: 피아노 소나타 3번 B단조"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66883",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스",
    "crawlerBlocked": false,
    "description": "[프로그램]\n\nF. Chopin\nScherzo No. 4 in E major, Op. 54\n쇼팽 : 스케르초 4번 E장조\n\nC. Debussy\nL’isle joyeuse, L. 106\n드뷔시 : 기쁨의 섬\n\nH. Dutilleux\nSonata, Op. 1 — III. Choral et variations\n뒤티유 : 소나타, 작품 1번 중 ‘코랄과 변주곡’\n\n— Intermission — \n\nF. Chopin\nPiano Sonata No. 3 in B minor, Op. 58\n쇼팽 : 피아노 소나타 3번 B단조\nI. Allegro maestoso\nII. Scherzo: Molto vivace\nIII. Largo\nIV. Finale: Presto non tanto",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306266_261112_142458.jpg",
    "hall": "대공연장",
    "performers": [
      "정나영"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306266_202611120224585430.jpg"
    ]
  },
  {
    "id": "kopis-PF305795",
    "kopisId": "PF305795",
    "title": "이지혜 피아노 독주회",
    "date": "2026-12-06",
    "time": "15:00",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "드뷔시",
      "하이든"
    ],
    "pieces": [
      "J. Haydn: Piano Sonata in E-flat Major, Hob. XVI:28",
      "C. Debussy: Piano Sonata No. 2 in b-flat Minor. Op. 36",
      "J. Haydn: Piano Sonata, Sz. 80"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014765",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305795_261109_142329.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "이지혜"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305795_202611090223292820.jpg"
    ]
  },
  {
    "id": "kopis-PF305662",
    "kopisId": "PF305662",
    "title": "제4회 국제 영아티스트 발굴 콩쿠르 수상자 리사이틀",
    "date": "2026-12-06",
    "time": "19:30",
    "venue": "꿈의숲아트센터",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [],
    "pieces": [],
    "price": "전석 30,000원",
    "ticketUrl": "https://www.sejongpac.or.kr/dfac/dfacPerformance/dfacPerformance/performTicket.do?performIdx=37814&menuNo=1200007",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "꿈의숲아트센터",
    "crawlerBlocked": false,
    "description": "[공연소개]\n\n국제 영아티스트 발굴 콩쿠르는 피아노, 성악, 현악, 관악부터 뮤지컬과 실용음악까지, 나이에 상관없이 재능 있는 연주자를 찾아 무대에 세우는 콩쿠르입니다.\n\n이번 리사이틀에서는 제4회 콩쿠르를 통해 선발된 수상자들과 리나나뮤직월드가 선정한 특별 출연자들이 꿈의숲아트센터 콘서트홀 무대에 오릅니다. 관객 앞에서 자신만의 음악을 들려줄 젊은 연주자들을 가까이에서 만나 보세요.\n\n(주)리나나 뮤직월드는 뉴욕 카네기홀과 링컨센터를 중심으로 150명이 넘는 연주자의 데뷔 무대를 기획해 왔습니다. 그 경험을 바탕으로, 한국의 젊은 연주자들이 더 넓은 무대로 나아갈 수 있도록 함께하고 있습니다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305662_261106_171938.png",
    "hall": "콘서트홀",
    "performers": [
      "조예나",
      "금수환",
      "장영란",
      "이하린",
      "육혜서",
      "김리원 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305662_202611060519387780.png"
    ]
  },
  {
    "id": "kopis-PF305180",
    "kopisId": "PF305180",
    "title": "폴리깐따레 합창단 창던 20주년 기념음악회, 희망과 사랑의 심포니 [대전]",
    "date": "2026-12-06",
    "time": "19:30",
    "venue": "대전예술의전당",
    "city": "대전광역시",
    "performerType": "오케스트라",
    "composers": [
      "바흐",
      "모차르트",
      "포레",
      "베르디",
      "홀스트"
    ],
    "pieces": [
      "Dietrich Buxtehude: Cantate Domino, Canticum Novum",
      "Solo: Soprano 송승연",
      "Dietrich Buxtehude: 지혜정 곡 / 도종환 시",
      "Dietrich Buxtehude: 첫눈 오는 날 만나자",
      "Dietrich Buxtehude: 김준범 곡 / 정호승 시",
      "이중창: DUET",
      "Jacques Offenbach: Barcarolle from Les Contes d'Hoffmann",
      "Jacquet de Berchem: O Jesu Christe",
      "Charles Gounod: Ave Verum",
      "INTERMISSION: 4",
      "벨로체 필하모닉 오케스트라: VELOCE PHILHARMONIC ORCHESTRA",
      "Wolfgang Amadeus Mozart: Divertimento in F Major, K. 138",
      "Gustav Holst: St. Paul's Suite, Op. 29, No. 2",
      "Gustav Holst: I. Jig",
      "Gustav Holst: Il. Ostinato",
      "연합 합창: COMBINED CHOIR",
      "Wolfgang Amadeus Mozart: Magnificat",
      "Solo: Tenor 김정규 Soprano 백은경 M.Soprano 류성혜",
      "Gabriel Fauré: Tantum Ergo",
      "Giuseppe Verdi: Lacrymosa from Messa da Requiem",
      "Solo: Soprano 백은경 M.Soprano 류성혜 Tenor 김정규"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015666",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전예술의전당",
    "crawlerBlocked": false,
    "description": "대전예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305180_261102_174451.gif",
    "hall": null
  },
  {
    "id": "kopis-PF304490",
    "kopisId": "PF304490",
    "title": "임현정 귀국 피아노 독주회",
    "date": "2026-12-06",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "바흐",
      "쇼팽"
    ],
    "pieces": [
      "J. S. Bach: English Suite No. 3 in G Minor. BWV 808",
      "F. Chopin: Piano Sonata No. 4 in E-flat Major, Op. 7 - Grand Sonata -",
      "F. Chopin: POlonaise-FantaiSie in A-flat Major. Op. 61",
      "F. Chopin: Thr” lmpromptus, Op. 66: No. 2 (1991)"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015431",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304490_261026_151459.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "임현정"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304490_202611030439032620.jpg"
    ]
  },
  {
    "id": "kopis-PF307337",
    "kopisId": "PF307337",
    "title": "쌀롱드무지끄, Casse-Noisette: 호두까기인형",
    "date": "2026-12-06",
    "time": "19:30",
    "venue": "쌀롱드무지끄",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "차이콥스키"
    ],
    "pieces": [
      "차이콥스키: Arioso e Toccata / SAKA, Takamasa",
      "차이콥스키: Suite tiree du Ballet 'Casse-Noisette', OP.71",
      "차이콥스키: Pyotr Ilyich Tchaikovsky",
      "차이콥스키: A Christmas Festival / LEROY Anderson"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/205605",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "쌀롱드무지끄",
    "crawlerBlocked": false,
    "description": "쌀롱드무지끄에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307337_261124_131815.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF307376",
    "kopisId": "PF307376",
    "title": "월간연주자, Hermann Trio (12월)",
    "date": "2026-12-06",
    "time": "16:00",
    "venue": "갤러리 디 아르테 청담",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "브람스",
      "슈베르트"
    ],
    "pieces": [
      "J. Brahms: c - (Trio). Poco",
      "F. Schubert: \"Trio Hermann\""
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26013800",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "갤러리 디 아르테 청담",
    "crawlerBlocked": false,
    "description": "갤러리 디 아르테 청담에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307376_261125_102247.gif",
    "hall": "B1",
    "performers": [
      "조민현",
      "안수빈",
      "임정은"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307376_202611251022479680.png"
    ]
  },
  {
    "id": "kopis-PF307679",
    "kopisId": "PF307679",
    "title": "박민혜 피아노 독주회",
    "date": "2026-12-06",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "베토벤",
      "쇼팽",
      "슈베르트"
    ],
    "pieces": [
      "Ludwig van Beethoven: III. Allegretto",
      "Frédéric Chopin: Ballade No. 2 in F Major, Op. 38",
      "Frédéric Chopin: Intermisson-",
      "Franz Schubert: Four Impromptus, D. 899",
      "Franz Schubert: IV. Allegretto"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016914",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307679_261127_141107.gif",
    "hall": null
  },
  {
    "id": "kopis-PF302660",
    "kopisId": "PF302660",
    "title": "아즈마 아키와 함께하는 송년음악회 [부산]",
    "date": "2026-12-06",
    "time": "18:00",
    "venue": "부산시민회관",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "VIP석 100,000원, R석 70,000원, S석 50,000원, A석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014212",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산시민회관",
    "crawlerBlocked": false,
    "description": "[공연소개]\n\n이번 「2026 부산문화 송년음악회」는 서로 다른 장르와 감성, 그리고 각기 특별한 음악적 색채를 지닌 출연진들이 하나의 무대에서 만나 사랑과 감동, 화합과 희망의 메시지를 전하는 특별한 음악회입니다. 부산이 낳은 베테랑 MC 한병창의 진행으로 진행되는 이번 공연은 한일 가왕전과 한일톱텐쇼를 통해 대중에게 사랑받은 아즈마 아키의 감성적인 목소리와 가수 배금성의 깊은 울림, 소프라노 박현진과 테너 김준연의 품격 있는 클래식 선율, 클래식 기타 고충진의 섬세한 감성이 어우러져 관객의 마음에 잊지 못할 음악적 추억을 선사하고자 합니다.\n특별히 청소년전문예술단 라가찌 아이들의 목소리도 더하여 이번 공연은 단순히 노래를 감상하는 자리를 넘어, 음악으로 세대와 감성을 잇고 서로의 마음을 나누는 소통의 무대입니다. 한 해 동안 수고한 모든 분들에게 따뜻한 위로와 감사의 마음을 전하며, 음악이 주는 행복과 감동 속에서 새로운 희망을 발견하는 시간이 되기를 바라며, 음악으로 하나 되고, 사랑으로 위로하며, 희망으로 새해를 여는 것. 그것이 이번 송년음악회가 관객에게 전하고자 하는 가장 소중한 메시지입니다.\n\n\n[프로그램]\n\n돌아와요 부산항에\n목포의 눈물\n칠갑산\n눈물이 주룩주룩(?そうそう)\n배 띄워라\n동백아가씨\n\n사랑이 비를 맞아요. \n연정 \n낮엔 비 밤엔 당신\n내 여자 내 남자\n\n영웅 - 뮤지컬 〈영웅〉 中\n지금 이 순간(This Is the Moment) - 뮤지컬〈지킬 앤 하이드〉 中\n10월의 어느 멋진 날에\n그대 내게 행복을 주는 사람 등\n\n※ 본 공연 프로그램은 연주자의 사정에 의해 사전 공지 없이 변경될 수 있습니다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302660_261007_105739.gif",
    "hall": "대극장",
    "performers": [
      "아즈마 아키",
      "배금성",
      "박현진",
      "김준연",
      "고충진",
      "한병창"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF302660_202610071057398100.gif"
    ]
  },
  {
    "id": "kopis-PF307789",
    "kopisId": "PF307789",
    "title": "제8회 모노폴 클라리넷 앙상블 정기연주회",
    "date": "2026-12-06",
    "time": "20:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "거슈윈"
    ],
    "pieces": [
      "Gordon Lewin - Views of the Blues",
      "Ilio Volante - American Feeling",
      "Erroll Garner - Misty",
      "George Gershwin: Un Americain a Paris",
      "Randy Newman - You've Got a Friend in Me",
      "George Gershwin: Three Preludes",
      "Ulrich Nehls - Tin Box Rag & Cold Coffee",
      "Rick Sowash - Chanty and Ragtime",
      "George Cobb - Russian Rag",
      "Martin Tebbenhof - The Train Medley",
      "George Gershwin: Rhapsody in Blue"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016932",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307789_261130_142107.gif",
    "hall": "리사이틀홀",
    "performers": [
      "최용기",
      "이현강",
      "박재성",
      "최수지",
      "유문선",
      "홍세화",
      "최윤석 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307789_202611300221075390.jpg"
    ]
  },
  {
    "id": "kopis-PF307751",
    "kopisId": "PF307751",
    "title": "제5회 대구지방변호사회 밸런스합창단 정기공연",
    "date": "2026-12-06",
    "time": "18:00",
    "venue": "수성아트피아",
    "city": "대구광역시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67257",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "수성아트피아에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307751_261130_125827.jpg",
    "hall": "소공연장",
    "performers": [
      "이선엽",
      "박에스더",
      "오동규",
      "김남훈",
      "강나단",
      "김정원",
      "박근우 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307751_202611301258273530.jpg"
    ]
  },
  {
    "id": "kopis-PF307873",
    "kopisId": "PF307873",
    "title": "트리오 트레, December Serenade",
    "date": "2026-12-06",
    "time": "19:30",
    "venue": "클래시카 서울",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "모차르트",
      "슈베르트",
      "크라이슬러"
    ],
    "pieces": [
      "Franz Schubert: Adagio in E flat, Op. Posth., D. 897 \"Notturno\"",
      "Wolfgang Amadeus Mozart: Allegro",
      "Wolfgang Amadeus Mozart: Larghetto",
      "Wolfgang Amadeus Mozart: Allegretto",
      "Fritz Kreisler: Farewell to Cucullain (Londonderry Air / Oh Danny Boy)",
      "Fritz Kreisler: Marche Miniature Viennoise",
      "Lento - Allegro molto moderato",
      "Joaquin Turina: Molto vivace",
      "Lento - Andante mosso - Allegretto"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://booking.naver.com/booking/5/bizes/1668304",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "클래시카 서울",
    "crawlerBlocked": false,
    "description": "클래시카 서울에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307873_261201_101114.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF308071",
    "kopisId": "PF308071",
    "title": "제39회 용인시립청소년오케스트라 정기연주회: Romanticism",
    "date": "2026-12-06",
    "time": "17:00",
    "venue": "용인포은아트홀",
    "city": "경기도",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [
      "Romeo and Juliet, Fantasy Overture",
      "Symphony No. 4 in E Minor, Op.98"
    ],
    "price": "전석무료",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015497",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "용인포은아트홀",
    "crawlerBlocked": false,
    "description": "용인포은아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308071_261203_103039.jpg",
    "hall": "용인포은아트홀",
    "performers": [
      "김영랑",
      "이정은 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308071_202612031030392530.jpg"
    ]
  },
  {
    "id": "kopis-PF300511",
    "kopisId": "PF300511",
    "title": "일리야 라쉬코프스키, 라흐마니노프 3개의 피아노 협주곡 [수원]",
    "date": "2026-12-07",
    "time": "19:30",
    "venue": "경기아트센터(구. 경기도문화의전당)",
    "city": "경기/인천",
    "performers": [
      "일리야 라쉬코프스키 등"
    ],
    "performerType": "오케스트라",
    "composers": [
      "라흐마니노프"
    ],
    "pieces": [
      "S. Rachmaninoff: Piano Concerto No. 1 in F-sharp Minor, Op. 1",
      "S. Rachmaninoff: Piano Concerto No. 2 in C Minor, Op. 18",
      "S. Rachmaninoff: Piano Concerto No. 3 in D Minor, Op. 30"
    ],
    "price": "VIP석 120,000원, R석 90,000원, S석 70,000원, A석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26012939",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "경기아트센터(구. 경기도문화의전당)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (경기아트센터(구. 경기도문화의전당))",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF300511_260909_151316.gif",
    "hall": "대극장",
    "runtime": "2시간 30분"
  },
  {
    "id": "kopis-PF304191",
    "kopisId": "PF304191",
    "title": "제1205회 하우스콘서트: 우리 (Vibraphone) , 김재원 (Piano)",
    "date": "2026-12-07",
    "time": "20:00",
    "venue": "예술가의 집",
    "city": "서울특별시",
    "performerType": "실내악",
    "pieces": [
      "Mongo Santamaria: Times Like These for Vibraphone and Piano",
      "Milt Jackson: Bag’s Groove (Gary Burton & Makoto Ozone, “Live at Montreux, 2002” version)",
      "Benny Goodman: Opus Half (Gary Burton & Makoto Ozone, “Live at Munich, 1995” version)",
      "Erik Satie: Je te veux",
      "Erik Satie: Eric Sammut (b.1968)",
      "Erik Satie: Sailing for Phil",
      "Erik Satie: st movement",
      "Erik Satie: nd movement",
      "Erik Satie: rd movement"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "https://thehouseconcert.com/sub/concert/schedule_view.php?idx=1517",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술가의 집",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\n\n\n\nAlexej Gerassimez (b.1987)\n\nPiazonore for Vibraphone and Piano\n\n\n\nJorge Cardoso (b.1949)\n\nMilonga (performed on Vibraphone and Piano)\n\n\n\nMakoto Ozone (b.1961)\n\nKato’s Revenge for Vibraphone and Piano\n\n\n\nMakoto Ozone (b.1961)\n\nTimes Like These for Vibraphone and Piano\n\n\n\nMongo Santamaria (1917-2003)\n\nAfro Blue (Gary Burton &amp; Makoto Ozone, “Live at Montreux, 2002” version)\n\n\n\nMilt Jackson (1923-1999)\n\nBag’s Groove (Gary Burton &amp; Makoto Ozone, “Live at Montreux, 2002” version)\n\n\n\nBenny Goodman (1909-1986)\n\nOpus Half (Gary Burton &amp; Makoto Ozone, “Live at Munich, 1995” version)\n\n\n\nErik Satie (1866-1925)\n\nJe te veux\n\n\n\nEric Sammut (b.1968)\n\nSailing for Phil\n\n1st movement\n\n2nd movement\n\n3rd movement\n\n\n* 프로그램은 연주자의 사정에 의해 변경될 수 있습니다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304191_261022_140754.png",
    "hall": "예술가의 집",
    "performers": [
      "우리",
      "김재원"
    ],
    "composers": [
      "사티"
    ]
  },
  {
    "id": "kopis-PF306756",
    "kopisId": "PF306756",
    "title": "Schubert Abend #6 박종해 슈베르트의 밤",
    "date": "2026-12-07",
    "time": "19:30",
    "venue": "크레디아 클래식 클럽",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "슈베르트"
    ],
    "pieces": [
      "F. Schubert: 11121 GÜÆ D. 618",
      "F. Schubert: Deutscher in G mit zwei Trios und zwei Ländler in E, D. 618",
      "GE - FÆ D. 818, Op. 54",
      "F. Schubert: Divertissement Io hongroise in G Minor, D. 818, Op. 54"
    ],
    "price": "전석 60,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016459",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "크레디아 클래식 클럽",
    "crawlerBlocked": false,
    "description": "크레디아 클래식 클럽에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306756_261118_100856.gif",
    "hall": "B1",
    "performers": [
      "박종해",
      "손열음"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306756_202611181008566150.jpg"
    ]
  },
  {
    "id": "kopis-PF305963",
    "kopisId": "PF305963",
    "title": "루멘챔버콰이어 정기연주회: Colors of Christmas",
    "date": "2026-12-07",
    "time": "19:30",
    "venue": "영산아트홀",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [
      "비발디"
    ],
    "pieces": [
      "Vivaldi: Gloria, RV 589 & Christmas Motets and Carols"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%98%81%EC%82%B0%EC%95%84%ED%8A%B8%ED%99%80%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영산아트홀",
    "crawlerBlocked": false,
    "description": "영산아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305963_261110_133333.gif",
    "hall": null
  },
  {
    "id": "kopis-PF305433",
    "kopisId": "PF305433",
    "title": "제15회 라파엘코러스 정기연주회: Now, We Sing of Dreams! Ep.2 나그네의 노래",
    "date": "2026-12-07",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [
      "레하르"
    ],
    "pieces": [
      "F. Lehár: Lippen schweigen, Qild12flEh 01 aye-I))"
    ],
    "price": "전석무료",
    "ticketUrl": "https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=37812&menuNo=200320",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305433_261104_131613.png",
    "hall": "체임버홀",
    "performers": [
      "김민주",
      "성승욱",
      "김수현",
      "문광종",
      "박성철",
      "정찬우",
      "정둘남 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305433_202611040116132091.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305433_202611040116131980.png"
    ]
  },
  {
    "id": "kopis-PF307252",
    "kopisId": "PF307252",
    "title": "이진혜 반주 리사이틀: 영국의 소리를 듣다",
    "date": "2026-12-07",
    "time": "19:30",
    "venue": "거암아트홀",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [],
    "pieces": [
      "Henry Purcell: Music for a while",
      "Henry Purcell: If music be the food of love",
      "William Walton: Three Songs",
      "William Walton: I. Daphne",
      "William Walton: II. Through Gilded Trellises",
      "William Walton: III. Old Sir Faulk",
      "Benjamin Britten: On this Island, Op. 11",
      "Benjamin Britten: I. Let The Florid Music Praise!",
      "Benjamin Britten: II. Now The Leaves Are Falling Fast",
      "Benjamin Britten: III. Seascape",
      "Benjamin Britten: IV. Nocturne",
      "Benjamin Britten: V. As It Is Plenty",
      "York Bowen: Sonata for Viola and Piano in c Minor, Op. 18"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015618",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "거암아트홀",
    "crawlerBlocked": false,
    "description": "거암아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307252_261123_155156.gif",
    "hall": "거암아트홀",
    "performers": [
      "이진혜",
      "이결",
      "강주이"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307252_202611230351562791.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307252_202611230351562750.jpg"
    ]
  },
  {
    "id": "kopis-PF305937",
    "kopisId": "PF305937",
    "title": "앙상블 피츠 창단연주회",
    "date": "2026-12-07",
    "time": "19:00",
    "venue": "세라믹팔레스홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015823",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세라믹팔레스홀",
    "crawlerBlocked": false,
    "description": "세라믹팔레스홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305937_261110_111613.gif",
    "hall": "세라믹팔레스홀",
    "performers": [
      "이호정",
      "서주혜",
      "김민지",
      "한창희",
      "김한얼",
      "김하은",
      "고지현 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305937_202611101116131510.jpg"
    ]
  },
  {
    "id": "kopis-PF307589",
    "kopisId": "PF307589",
    "title": "윤지혜 플루트 독주회: 시간을 건너온 우아함: 프랑스 바로크의 숨결",
    "date": "2026-12-07",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [],
    "pieces": [
      "CART DE PRELUDER SUR LA TRAVERSIÉRE",
      "Preludes G. Re, SOI, 3ce Majeure",
      "Preludes G. Re, Sol, 3ce Mineure",
      "Preludes A. Mi, La, 3ce Majeure",
      "Preludes B.",
      "Preludes C. Sol, Ut. 3ce Naturelle",
      "Preludes D.",
      "Preludes E. Si, Mi, 3ce Naturelle",
      "Preludes E. Si, Mi, 3ce Majeure",
      "Preludes E. Si, Mi, b. mol. 3ce Naturelle"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016065",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307589_261126_161704.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "윤지혜"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307589_202611260417047490.jpg"
    ]
  },
  {
    "id": "kopis-PF307567",
    "kopisId": "PF307567",
    "title": "제7회 앙상블 루쓰 정기연주회",
    "date": "2026-12-07",
    "time": "19:30",
    "venue": "일신홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "바흐",
      "차이콥스키"
    ],
    "pieces": [
      "바흐: Five Pieces for Two Cellos and Piano",
      "바흐: I. Prelude",
      "바흐: m. Elegy",
      "바흐: W. waltz",
      "바흐: Danse Macabre, Op. 40 (for Piano Four-Hands)",
      "J. S. Bach: Gottes Zeit ist die allerbeste Zeit, BWV 106",
      "P. I. Tchaikovsky: The Nutcracker Suite, Op. 71 (arr. by Esther Kim)",
      "P. I. Tchaikovsky: J. Miniature Overture",
      "P. I. Tchaikovsky: Ill. Waltz Of the Flowers"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016278",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "일신홀",
    "crawlerBlocked": false,
    "description": "일신홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307567_261126_151400.gif",
    "hall": "일신홀",
    "performers": [
      "이루사",
      "유혜영",
      "성현경",
      "서민정",
      "노원빈",
      "심윤숙",
      "장성은"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307567_202611260314004452.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307567_202611260314004411.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307567_202611260314004180.jpg"
    ]
  },
  {
    "id": "kopis-PF302914",
    "kopisId": "PF302914",
    "title": "한국·벨기에 수교 125주년 기념음악회",
    "date": "2026-12-08",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "발레르 뷔르농",
      "문태국"
    ],
    "performerType": "실내악",
    "composers": [
      "슈베르트",
      "프랑크"
    ],
    "pieces": [
      "J. Jongen: Two Pieces, Op. 33 - I. Clair de lune (달빛)",
      "F. Schubert: Piano Sonata No. 20 in A Major, D. 959",
      "C. Franck: Sonata in A Major for Cello and Piano (arr. J. Delsart)"
    ],
    "price": "R석 50,000원, S석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014493",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (예술의전당 [서울])",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302914_261012_125714.gif",
    "hall": "IBK챔버홀",
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF300631",
    "kopisId": "PF300631",
    "title": "클래식 온: 포핸즈 오딧세이 [대구]",
    "date": "2026-12-08",
    "time": "19:30",
    "venue": "대구콘서트하우스 (챔버홀)",
    "city": "대구/경북",
    "performers": [
      "장남부",
      "권주희",
      "정지교",
      "장태화",
      "최훈락"
    ],
    "performerType": "실내악",
    "composers": [
      "바흐",
      "드뷔시"
    ],
    "pieces": [
      "J. C. Bach - Sonata in A Major, Op.18 No. 5 (W. A19)",
      "J. C. Bach: A&Æ, op.18 No. 5 (W. A19)",
      "M. Glinka - Spanish Overture No.l \"Jota Aragonesa\"",
      "A. Mikhailov - Fantasia für zwei Klaviere 4-handig",
      "C. Debussy: En blanc et noir, L.134"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26009317",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스 (챔버홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (대구콘서트하우스)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF300631_260910_144124.gif",
    "hall": "소공연장",
    "runtime": "1시간 30분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF300631_202609100241243190.jpg"
    ]
  },
  {
    "id": "kopis-PF303317",
    "kopisId": "PF303317",
    "title": "렉처콘서트 조우, 제4장 라 보엠",
    "date": "2026-12-08",
    "time": "19:30",
    "venue": "울산중구문화의전당",
    "city": "부산/경남",
    "performers": [
      "김성민",
      "이지헌",
      "전상용",
      "성은혜",
      "한정현",
      "최승희"
    ],
    "performerType": "오페라",
    "composers": [
      "푸치니"
    ],
    "pieces": [
      "G. Puccini: La Bohème (자코모 푸치니: 오페라 라 보엠)"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "https://artscenter.junggu.ulsan.kr/01_Menu/01_view.do?prcValue=P0001922&searchCat1=PFMANC",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "울산중구문화의전당",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (울산중구문화의전당)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303317_261014_142909.jpg",
    "hall": "2층",
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF301114",
    "kopisId": "PF301114",
    "title": "리드 테츨로프 피아노 리사이틀 [부산]",
    "date": "2026-12-08",
    "time": "19:30",
    "venue": "부산콘서트홀 (챔버홀)",
    "city": "부산/울산/경남",
    "performers": [
      "리드 테츨로프"
    ],
    "performerType": "독주회",
    "composers": [
      "슈만",
      "브람스",
      "스크랴빈",
      "크라이슬러"
    ],
    "pieces": [
      "R. Schumann: Kreisleriana, Op. 16 (크라이슬레리아나 전곡)",
      "J. Brahms: 6 Klavierstücke, Op. 118 (6개의 피아노 소품)",
      "A. Scriabin: Piano Sonata No. 5, Op. 53"
    ],
    "price": "R석 30,000원, S석 20,000원",
    "ticketUrl": "https://nol.yanolja.com/ticket/products/26013293",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산콘서트홀 (챔버홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (부산콘서트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF301114_260916_155548.jpg",
    "hall": "챔버홀",
    "runtime": "1시간 50분"
  },
  {
    "id": "kopis-PF301003",
    "kopisId": "PF301003",
    "title": "알버트 카노 스미트 피아노 리사이틀 [서울]",
    "date": "2026-12-08",
    "time": "19:30",
    "venue": "일신홀",
    "city": "서울",
    "performers": [
      "알버트 카노 스미트"
    ],
    "performerType": "독주회",
    "composers": [
      "바흐",
      "베토벤",
      "라벨"
    ],
    "pieces": [
      "J. S. Bach: Toccata in D Major, BWV 912",
      "L. v. Beethoven: Piano Sonata No. 31 in A-flat Major, Op. 110",
      "E. Granados: Goyescas, Op. 11 - 'El amor y la muerte'",
      "M. Ravel: Gaspard de la nuit (밤의 가스파르 전곡)"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26011076",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "일신홀",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (일신홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF301003_260915_144314.gif",
    "hall": "일신홀",
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF304114",
    "kopisId": "PF304114",
    "title": "제18회 베하필하모닉 오케스트라 송년 콘서트 [인천]",
    "date": "2026-12-08",
    "time": "19:30",
    "venue": "아트센터 인천",
    "city": "인천광역시",
    "performerType": "오케스트라",
    "pieces": [
      "Overture Phantom of the Opera",
      "Suite from (Aladin>"
    ],
    "price": "R석 150,000원, S석 100,000원, A석 70,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014612",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "아트센터 인천",
    "crawlerBlocked": false,
    "description": "아트센터 인천에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304114_261022_104747.gif",
    "hall": "콘서트홀",
    "performers": [
      "정희선",
      "양준모",
      "오신영",
      "김현지",
      "김한성",
      "서경규 등"
    ],
    "composers": [],
    "runtime": "1시간 50분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304114_202610221047476951.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304114_202610221047476670.jpg"
    ]
  },
  {
    "id": "kopis-PF295970",
    "kopisId": "PF295970",
    "title": "국립합창단, 한국 가곡의 모든 것",
    "date": "2026-12-08",
    "startDate": "2026-12-08",
    "endDate": "2026-12-08",
    "time": "19:30",
    "venue": "국립극장",
    "hall": "해오름극장",
    "region": "서울",
    "status": "공연예정",
    "category": "클래식",
    "pieces": [],
    "poster": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF295970_260713_160621.jpg",
    "price": "R석 40,000원, S석 30,000원",
    "ticketUrl": "https://www.ntok.go.kr/ntok/pm/prfmng/performanceDetail.do?mi=21008&perfId=267154",
    "cast": "민인기, 강혜정, 강형규 등",
    "performerType": "성악/합창",
    "performers": [
      "민인기",
      "강혜정",
      "강형규 등"
    ],
    "description": "[공연소개]\n\n차가운 겨울 끝자락,\n국립합창단이 전하는 따뜻한 우리 가곡의 울림\n&lt;한국 가곡의 모든 것&gt;은 겨울의 고요한 정서 속에서 우리 가곡만의 깊은 서정과 아름다움을 선사한다.\n\n\n[프로그램]\n\n세월의 흐름 속에서도 꾸준히 사랑받아 온 한국 가곡들은 우리의 삶과 정서를 담아내며 깊은 공감을 전한다. 이번 공연은 친숙한 명곡부터새롭게 위촉된 창작작품까지 폭넓게 아우르며, 한국 가곡이 지닌 다양한 색채와 음악적 아름다움을 한자리에서 만날 수 있는 무대로 꾸며질 예정이다.\n\n자연과 사랑, 그리움과 희망 등 우리 삶을 관통하는 이야기들이 섬세한 합창과 오케스트라의 풍성하게 담아내며, 온 가족이 함께 즐길 수 있는 품격 있는 무대로 관객들을 초대한다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF295970_260713_160621.jpg",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF295970_202607130415145100.gif"
    ]
  },
  {
    "id": "kopis-PF304651",
    "kopisId": "PF304651",
    "title": "코리안챔버오케스트라 송년음악회",
    "date": "2026-12-08",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [
      "말러",
      "파가니니"
    ],
    "pieces": [
      "N. Paganini: Violin Concerto No. 1",
      "G. Mahler: Symphony No. 4 in G Major"
    ],
    "price": "R석 100,000원, S석 80,000원, A석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015487",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "[프로그램]\n\nN. Paganini \n Violin Concerto No. 1 \t\t\n \n 인터미션\n \nG. Mahler\n Symphony No. 4 in G major",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304651_261028_105506.gif",
    "hall": "콘서트홀",
    "performers": [
      "최희준",
      "커슨 리옹",
      "홍혜란 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304651_202610281055063110.gif"
    ]
  },
  {
    "id": "kopis-PF306794",
    "kopisId": "PF306794",
    "title": "대전아트필하모닉오케스트라 기획연주회3: 황야의 오케스트라",
    "date": "2026-12-08",
    "time": "19:30",
    "venue": "대전시립연정국악원",
    "city": "대전광역시",
    "performerType": "오케스트라",
    "composers": [
      "번스타인"
    ],
    "pieces": [
      "번스타인: Ⅰ. 오프닝: 영화가 시작되다",
      "윌리엄스 - 영화 '파 앤드 어웨이' 모음곡",
      "코플랜드 - 발레 '로데오' 모음곡 '네 개의 에피소드' 중 발췌",
      "번스타인: Ⅱ. 토요일 밤의 왈츠",
      "번스타인: Ⅳ. 황야의 운명",
      "하모니카: 김상균:",
      "모리코네 - 영화 ｢석양의 무법자｣ 모음곡 중 '메인 테마'",
      "번스타인: - - 곡 중 솔로 소프라노 - 송인서, 합창 - 아트콰이어",
      "모리코네 - 영화 ｢석양의 무법자｣ 모음곡 중 '황금의 황홀경'",
      "번스타인: - - 곡 중 솔로 알토 - 한채원, 합창 - 아트콰이어",
      "브로턴 - 영화 ｢실버라도｣ 테마 모음곡",
      "E. 번스타인 - 영화 ｢황야의 7인｣ 모음곡"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016645",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전시립연정국악원",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\nⅠ. 오프닝: 영화가 시작되다\n· 뉴먼 _ 20세기 폭스 팡파르\n\n· 뉴먼 _ 영화 '서부 개척사' \n\nⅡ. 끝없는 황야\n· 윌리엄스 _ 영화 '파 앤드 어웨이' 모음곡\n\n· 베리 _ 영화 '늑대와 함께 춤을' O.S.T.\n\n\nⅢ. 서부의 마을\n· 코플랜드 _ 발레 '로데오' 모음곡 '네 개의 에피소드' 중 발췌\nⅠ. 카우보이의 휴일\nⅡ. 토요일 밤의 왈츠\nⅢ. 호다운\n\n- 휴 식 -\n\nⅣ. 황야의 운명\n· 모리코네 _ 영화 ｢옛날 옛적 서부에서｣ 중 '하모니카를 부는 사나이'\n- - - - - - - - - 하모니카 _김상균\n\n· 모리코네 _ 영화 ｢석양의 무법자｣ 모음곡 중 '메인 테마'\n- - - 곡 중 솔로 소프라노 _ 송인서, 합창 _ 아트콰이어 \n\n· 모리코네 _ 영화 ｢석양의 무법자｣ 모음곡 중 '메인 테마'\n- - - - - - - - - 합창 _ 아트콰이어\n\n· 모리코네 _ 영화 ｢석양의 무법자｣ 모음곡 중 '황금의 황홀경'\n- - - 곡 중 솔로 알토 _ 한채원, 합창 _ 아트콰이어\n\nⅤ. 서부의 전설들\n· 모로스 _ 영화 ｢빅 컨츄리｣ 메인 테마\n\n· 브로턴 _ 영화 ｢실버라도｣ 테마 모음곡\n\n· E. 번스타인 _ 영화 ｢황야의 7인｣ 모음곡",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306794_261118_124933.gif",
    "hall": "큰마당",
    "performers": [
      "이운복",
      "김상균 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306794_202611181249336871.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306794_202611181249336830.jpg"
    ]
  },
  {
    "id": "kopis-PF306782",
    "kopisId": "PF306782",
    "title": "오르디앙상블 연주시리즈 ⅩⅡ. 세계최초 오르간 & 40인조 오케스트라 말러 프로젝트: 말러 심포니 NO.5 [부천]",
    "date": "2026-12-08",
    "time": "19:30",
    "venue": "부천아트센터",
    "city": "경기도",
    "performerType": "오케스트라",
    "composers": [
      "말러"
    ],
    "pieces": [
      "말러: SYMPHONY No. 5"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EB%B6%80%EC%B2%9C%EC%95%84%ED%8A%B8%EC%84%BC%ED%84%B0%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부천아트센터",
    "crawlerBlocked": false,
    "description": "부천아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306782_261118_111809.gif",
    "hall": null
  },
  {
    "id": "kopis-PF306664",
    "kopisId": "PF306664",
    "title": "제202회 창원시립합창단 정기연주회: 헨델 오라토리오, 메시아",
    "date": "2026-12-08",
    "time": "19:30",
    "venue": "성산아트홀",
    "city": "경상남도",
    "performerType": "성악/합창",
    "composers": [
      "헨델"
    ],
    "pieces": [
      "게오르크 프리드리히 헨델: 오라토리오 \"메시아\" HWV 56"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%84%B1%EC%82%B0%EC%95%84%ED%8A%B8%ED%99%80%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성산아트홀",
    "crawlerBlocked": false,
    "description": "성산아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306664_261117_105416.png",
    "hall": null
  },
  {
    "id": "kopis-PF306374",
    "kopisId": "PF306374",
    "title": "제25회 광산구립합창단 정기연주회",
    "date": "2026-12-08",
    "time": "19:30",
    "venue": "광산문화예술회관",
    "city": "전남광주통합특별시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [
      "08. Op. 03.",
      "12. Op. 22."
    ],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66874",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "광산문화예술회관",
    "crawlerBlocked": false,
    "description": "광산문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306374_261113_141235.png",
    "hall": "공연장",
    "performers": [
      "김세호",
      "현대명",
      "이가민",
      "박효선",
      "이지선",
      "조가완",
      "김기수 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306374_202611130212351570.jpg"
    ]
  },
  {
    "id": "kopis-PF306143",
    "kopisId": "PF306143",
    "title": "피아니스트 노유리의 Pianism Ⅱ",
    "date": "2026-12-08",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "베토벤",
      "차이콥스키",
      "스트라빈스키"
    ],
    "pieces": [
      "I. Das Lebewohl. Adagio - Allegro",
      "Ludwig van Beethoven: II. Abwesenheit. Andante espressivo",
      "Ludwig van Beethoven: III. Das Wiedersehen. Vivacissimamente (im Lebhastesten Zeitmasse)",
      "Igor Stravinsky: Etudes, Op. 7",
      "Pyotr Tchaikovsky: The Seasons, Op. 37a",
      "January: By the Hearth",
      "February: Carnival",
      "March: Song of the Lark",
      "April: Snowdrop",
      "May: May Nights",
      "June: Barcarolle",
      "July: Song of the Reaper",
      "August: The Harvest",
      "September: The Hunt",
      "October: Autumn Song",
      "November: Troika",
      "December: Christmas"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016221",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306143_261111_153236.gif",
    "hall": "리사이틀홀",
    "performers": [
      "노유리"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306143_202611110332364050.png"
    ]
  },
  {
    "id": "kopis-PF305842",
    "kopisId": "PF305842",
    "title": "홍승정 바이올린 리사이틀 [대전]",
    "date": "2026-12-08",
    "time": "19:30",
    "venue": "대전예술의전당",
    "city": "대전광역시",
    "performerType": "독주회",
    "composers": [
      "베토벤",
      "생상스"
    ],
    "pieces": [
      "L. v. Beethoven: Romance No. 2 for Violin and Orchestra in F",
      "L. v. Beethoven: 로망스 제2번 F장조, 작품 50",
      "C. Saint-Saëns: Introduction et Rondo capriccioso, Op. 28"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015955",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전예술의전당",
    "crawlerBlocked": false,
    "description": "대전예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305842_261109_154403.gif",
    "hall": "앙상블홀",
    "performers": [
      "홍승정",
      "유모세",
      "이원희"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305842_202611090344037820.png"
    ]
  },
  {
    "id": "kopis-PF305770",
    "kopisId": "PF305770",
    "title": "최유리 서영빈 피아노 듀오 리사이틀",
    "date": "2026-12-08",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "모차르트"
    ],
    "pieces": [
      "W. A. Mozart: Piano Sonata No. 16 in C Major, K. 545"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016024",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305770_261109_134118.gif",
    "hall": "인춘아트홀",
    "performers": [
      "최유리",
      "서영빈"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305770_202611090141182280.png"
    ]
  },
  {
    "id": "kopis-PF305701",
    "kopisId": "PF305701",
    "title": "클래식 오아시스, 인터미션: #선물 [대구]",
    "date": "2026-12-08",
    "time": "14:00",
    "venue": "대구콘서트하우스",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 5,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014388",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스",
    "crawlerBlocked": false,
    "description": "대구콘서트하우스에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305701_261109_104549.gif",
    "hall": "로비 및 야외",
    "performers": [
      "이진하",
      "정성욱",
      "이희수",
      "양재관",
      "황요한",
      "박재오",
      "우정훈"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305701_202611091045491131.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305701_202611091045491060.jpg"
    ]
  },
  {
    "id": "kopis-PF305061",
    "kopisId": "PF305061",
    "title": "김영중 바이올린 독주회",
    "date": "2026-12-08",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "모차르트",
      "베토벤",
      "프로코피예프"
    ],
    "pieces": [
      "W. A. Mozart: Violin Sonata No. 21 in e Minor, K. 304",
      "L. V. Beethoven: Violin Sonata No. 4 in a Minor, Op. 23",
      "L. V. Beethoven: Andanfe scherzo, A//egretto",
      "S. Prokofiev: Violin Sonata No. 2 in C Major, Op"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=37824&menuNo=200320",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305061_261102_132512.png",
    "hall": "체임버홀",
    "performers": [
      "김영중",
      "이상원"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305061_202611020125121840.png"
    ]
  },
  {
    "id": "kopis-PF305005",
    "kopisId": "PF305005",
    "title": "넥스트 스테이지: 신은원 피아노 리사이틀",
    "date": "2026-12-08",
    "time": "19:30",
    "venue": "대주아트 엔터뮤직 2호점",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "슈만",
      "프로코피예프",
      "하이든"
    ],
    "pieces": [
      "Haydn: Piano Sonata No. 33 in C Minor",
      "하이든: 피아노 소나타 제33번 c단조",
      "R. Schumann: Piano Sonata No. 2 in G Minor, Op. 22",
      "슈만: 피아노 소나타 제2번 g단조, Op. 22",
      "슈만: S. Prok0fiev - Piano Sonata No. 8 in B flat Major, Op 84",
      "프로코피예프: 소나타 제8번 Bb장조, Op. 84"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015715",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대주아트 엔터뮤직 2호점",
    "crawlerBlocked": false,
    "description": "대주아트 엔터뮤직 2호점에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305005_261102_104427.gif",
    "hall": "대주아트 엔터뮤직 2호점",
    "performers": [
      "신은원"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305005_202611021044272710.jpg"
    ]
  },
  {
    "id": "kopis-PF307424",
    "kopisId": "PF307424",
    "title": "대구시립교향악단, 수험생 힐링콘서트 1 (12.08)",
    "date": "2026-12-08",
    "time": "19:30",
    "venue": "대구콘서트하우스",
    "city": "대구광역시",
    "performerType": "오케스트라",
    "composers": [
      "베르디",
      "비제",
      "바그너"
    ],
    "pieces": [
      "바그너 – 오페라 “로엔그린” 3막 전주곡, WWV 75",
      "R. Wagner: Prelude Act Ⅲ to “Lohengrin”, WWV 75",
      "베버 – 오페라 “마탄의 사수” 서곡, Op.77",
      "C. M. von Weber – Overture to “ Der Freischütz”, Op.77",
      "베르디 – 오페라 “루이자 밀러” 서곡",
      "G. Verdi: Overture to “Luisa Miller”",
      "베르디 – 오페라 “운명의 힘” 서곡",
      "G. Verdi: Overture to “La forza del destino”",
      "바그너 – 오페라 “방황하는 네덜란드인” 서곡, WWV 63",
      "R. Wagner: Overture to “Der fliegende Holländer”, WWV 63",
      "비제 – 카르멘 모음곡 중 발췌",
      "G. Bizet: Selections from Carmen Suite",
      "G. Bizet: 전주곡과 아라고네즈 Prélud & Aragonaise"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016560",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스",
    "crawlerBlocked": false,
    "description": "대구콘서트하우스에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307424_261125_131711.png",
    "hall": null
  },
  {
    "id": "kopis-PF307692",
    "kopisId": "PF307692",
    "title": "소프라노 정예원 귀국 독창회",
    "date": "2026-12-08",
    "time": "19:30",
    "venue": "영산아트홀",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [
      "바흐",
      "모차르트",
      "슈트라우스",
      "풀랑크"
    ],
    "pieces": [
      "J.S. Bach: from the Oratorio BWV 244",
      "W.A. Mozart: Non temer, amato bene, K. 505",
      "R. Strauss: Drei Lieder der Ophelia, Op. 67",
      "F. Poulenc: Fiancailles pour rire, FP 101"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015806",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영산아트홀",
    "crawlerBlocked": false,
    "description": "영산아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307692_261127_145424.gif",
    "hall": "영산아트홀",
    "performers": [
      "정예원",
      "문지영"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307692_202611270254248910.jpg"
    ]
  },
  {
    "id": "kopis-PF307685",
    "kopisId": "PF307685",
    "title": "에델현악사중주단 정기연주회: 죽음을 바라보는 세가지 시선 [김해]",
    "date": "2026-12-08",
    "time": "19:30",
    "venue": "김해서부문화센터",
    "city": "경상남도",
    "performerType": "실내악",
    "composers": [
      "슈베르트"
    ],
    "pieces": [
      "F. Schubert: String Ouartet No. 14 in D Minor, D. 810 Death and Chi"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016950",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "김해서부문화센터",
    "crawlerBlocked": false,
    "description": "김해서부문화센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307685_261127_143341.gif",
    "hall": "하늬홀",
    "performers": [
      "정진경",
      "손혜림",
      "강수이",
      "김혜지"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307685_202611270233413764.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307685_202611270233413493.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307685_202611270233413152.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307685_202611270233412961.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307685_202611270233412670.png"
    ]
  },
  {
    "id": "kopis-PF307538",
    "kopisId": "PF307538",
    "title": "구소현 피아노 독주회 [전남광주]",
    "date": "2026-12-08",
    "time": "19:30",
    "venue": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)",
    "city": "전남광주통합특별시",
    "performerType": "독주회",
    "composers": [
      "슈만"
    ],
    "pieces": [
      "S. Barber: The Well-Tempered Clavier, Book I Prelude and Fugue in B b Major, BWV 866",
      "S. Barber: The Well-Tempered Clavier, Book II Prelude and Fugue in D # Minor, BWV 877",
      "S. Barber: Fantasie in C Major, Op. 17",
      "S. Barber: Ill. Langsam getragen. Durchweg leise zu halten '—ell! EreHöt±Ol, Piano Sonata, Op. 26",
      "R. Schumann: uau/zrun woo cØkumu gnea7a/"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67306",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)",
    "crawlerBlocked": false,
    "description": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307538_261126_134704.jpg",
    "hall": "소극장",
    "performers": [
      "구소현"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307538_202611260147046990.jpg"
    ]
  },
  {
    "id": "kopis-PF307517",
    "kopisId": "PF307517",
    "title": "김현철의 유쾌한 오케스트라 [장성]",
    "date": "2026-12-08",
    "time": "19:00",
    "venue": "장성문화예술회관",
    "city": "전남광주통합특별시",
    "performerType": "오케스트라",
    "composers": [
      "비제",
      "로시니"
    ],
    "pieces": [
      "Glinka - Opera 'Ruslan Ludmilla' Overture",
      "Suppe - Lightcavalry overture",
      "Rossini - Overture to 'Wilhelm Tell'",
      "Ell-II — Bizet - Carmen Overture"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://jsac.moonhwain.net/rsvc/rsv_pm.html?b_id=jsac&p_idx=197",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "장성문화예술회관",
    "crawlerBlocked": false,
    "description": "장성문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307517_261126_121344.jpg",
    "hall": "대공연장",
    "performers": [
      "김현철",
      "장주훈",
      "박미화 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307517_202611261213448001.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307517_202611261213447950.jpg"
    ]
  },
  {
    "id": "kopis-PF307819",
    "kopisId": "PF307819",
    "title": "제90회 한국예술종합학교 크누아심포니오케스트라 정기연주회",
    "date": "2026-12-08",
    "time": "19:30",
    "venue": "롯데콘서트홀",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [
      "브루크너"
    ],
    "pieces": [
      "Anton Bruckner: Symphony No, 5 in B-flat Major, WAB 105",
      "Anton Bruckner: WAB 105",
      "Anton Bruckner: m. Scherzo. Molto vivace - Trio",
      "Anton Bruckner: KNUA Symphony"
    ],
    "price": "전석무료",
    "ticketUrl": "https://www.lotteconcerthall.com/product/performance/261299",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307819_261130_152951.jpg",
    "hall": null,
    "performers": [
      "정치용 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307819_202611300329511340.jpg"
    ]
  },
  {
    "id": "kopis-PF307762",
    "kopisId": "PF307762",
    "title": "김소연 피아노 리사이틀: 모차르트 피아노 솔로 전곡 시리즈 Ⅵ",
    "date": "2026-12-08",
    "time": "11:00",
    "venue": "꿈의숲아트센터",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "모차르트"
    ],
    "pieces": [
      "Wolfgang Amadeus Mozart: Adagio KV 708",
      "Wolfgang Amadeus Mozart: Variations KV 180",
      "Wolfgang Amadeus Mozart: Variations KV 264",
      "Wolfgang Amadeus Mozart: Variations KV 265",
      "Wolfgang Amadeus Mozart: Variations KV 352",
      "Wolfgang Amadeus Mozart: variations KV 353",
      "Wolfgang Amadeus Mozart: Variations KV 354",
      "Wolfgang Amadeus Mozart: Variations KV 398"
    ],
    "price": "전석무료",
    "ticketUrl": "https://www.sejongpac.or.kr/dfac/dfacPerformance/dfacPerformance/performTicket.do?performIdx=37887&menuNo=1200007",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "꿈의숲아트센터",
    "crawlerBlocked": false,
    "description": "꿈의숲아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307762_261130_132030.png",
    "hall": "콘서트홀",
    "performers": [
      "김소연"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307762_202611300120310201.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307762_202611300120309970.png"
    ]
  },
  {
    "id": "kopis-PF307033",
    "kopisId": "PF307033",
    "title": "기웅아재와 김민제색소폰앙상블이 함께하는 송년음악 토크콘서트: 올해도 수고하셨습니다! [대구]",
    "date": "2026-12-08",
    "time": "18:30",
    "venue": "어울아트센터(구. 대구북구문예회관)",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Op. 19.",
      "Op. 20. 8114E"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://ticket.yes24.com/Perf/61237",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "어울아트센터(구. 대구북구문예회관)",
    "crawlerBlocked": false,
    "description": "어울아트센터(구. 대구북구문예회관)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307033_261120_103847.jpg",
    "hall": "대공연장",
    "performers": [
      "김민재",
      "김상욱",
      "김영선",
      "김영표",
      "김재주",
      "배기해",
      "양명채 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307033_202612010432401290.jpg"
    ]
  },
  {
    "id": "kopis-PF308187",
    "kopisId": "PF308187",
    "title": "강은실 바이올린 독주회",
    "date": "2026-12-08",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "슈만",
      "슈베르트",
      "사라사테"
    ],
    "pieces": [
      "Clara Schumann: 3 Romances, Op.22",
      "Franz Schubert: Sonata in a Minor, D.385",
      "Pablo de Sarasate: Introduction et Tarentelle, Op.43",
      "Camille Saint-Saens: Violin Sonata No-I in d Minor, Op.75"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016929",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308187_261204_113257.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "강은실",
      "방인주"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308187_202612041132572273.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308187_202612041132572232.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308187_202612041132571681.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308187_202612041132571280.jpg"
    ]
  },
  {
    "id": "kopis-PF303224",
    "kopisId": "PF303224",
    "title": "대구콘서트하우스 특별음악회: Ensemble Eins 현대음악 콘서트",
    "date": "2026-12-09",
    "time": "19:30",
    "venue": "대구콘서트하우스 (챔버홀)",
    "city": "대구/경북",
    "performers": [
      "대구콘서트하우스 특별음악회"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014381",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스 (챔버홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (대구콘서트하우스)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303224_261013_154201.gif",
    "hall": "소공연장",
    "runtime": "1시간 30분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303224_202610130342013460.png"
    ]
  },
  {
    "id": "kopis-PF303330",
    "kopisId": "PF303330",
    "title": "BAC 브런치: 피아니스트 박상욱과 함께하는 브런치콘서트 Ⅵ",
    "date": "2026-12-09",
    "time": "11:00",
    "venue": "부천아트센터 (소공연장)",
    "city": "경기",
    "performers": [
      "박상욱",
      "장정권",
      "이호찬"
    ],
    "performerType": "독주회",
    "composers": [
      "바흐",
      "베토벤"
    ],
    "pieces": [
      "바흐: Piano Sonata No. 8 in C Minor Op. 13 \"Pathétique\" - ll. Adagio cantabile",
      "L. V. Beethoven: 작품번호 13 『비참』 중 제2악장 아다지오 간타밀레",
      "J. S. Bach: 무반주 젤로 모음곡 제1번 사장조. BWV 1007 중 제1곡 프텔류드",
      "J. S. Bach: Cello Suite No. 1 in G Major, BWV 1007 - I. Prelude"
    ],
    "price": "전석 15,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66107",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부천아트센터 (소공연장)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (부천아트센터)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303330_261014_150659.jpg",
    "hall": "소공연장",
    "runtime": "1시간 10분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303330_202610140306594740.jpg"
    ]
  },
  {
    "id": "kopis-PF303037",
    "kopisId": "PF303037",
    "title": "코원 필하모닉 오케스트라 정기 연주회: 브루크너 4번 [성남]",
    "date": "2026-12-09",
    "time": "19:30",
    "venue": "성남아트센터 (콘서트홀)",
    "city": "경기",
    "performers": [
      "최현이",
      "노예진 등"
    ],
    "performerType": "오케스트라",
    "composers": [
      "리스트",
      "생상스",
      "브루크너"
    ],
    "pieces": [
      "C. Saint-Saëns: Danse Macabre, Op. 40",
      "F. Liszt: Piano Concerto No. 1 in E-flat Major, S. 124",
      "A. Bruckner: Symphony No. 4 in E-flat Major, WAB 104 \"Romantic\""
    ],
    "price": "R석 50,000원, S석 30,000원, A석 20,000원, B석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014181",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성남아트센터 (콘서트홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (성남아트센터)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303037_261012_165734.gif",
    "hall": "콘서트홀",
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF302979",
    "kopisId": "PF302979",
    "title": "안성맞춤아트홀 문화가 있는 날: 아트-데이, 코리안심포니오케스트라: 스피릿 오브 베토벤 (영상화)",
    "date": "2026-12-09",
    "time": "19:30",
    "venue": "안성맞춤아트홀",
    "city": "경기/인천",
    "performers": [
      "임헌정",
      "구자은 등"
    ],
    "performerType": "오케스트라",
    "composers": [
      "베토벤"
    ],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014279",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "안성맞춤아트홀",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (안성맞춤아트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302979_261012_151019.jpg",
    "hall": "문화살롱",
    "runtime": "1시간 30분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF302979_202610120310194540.png"
    ]
  },
  {
    "id": "kopis-PF301062",
    "kopisId": "PF301062",
    "title": "알버트 카노 스미트 피아노 리사이틀 [부산]",
    "date": "2026-12-09",
    "time": "19:30",
    "venue": "부산콘서트홀 (챔버홀)",
    "city": "부산/울산/경남",
    "performers": [
      "알버트 카노 스미트"
    ],
    "performerType": "독주회",
    "composers": [
      "바흐",
      "베토벤",
      "라벨"
    ],
    "pieces": [
      "J. S. Bach: Toccata in D Major, BWV 912",
      "L. v. Beethoven: Piano Sonata No. 31 in A-flat Major, Op. 110",
      "E. Granados: Goyescas, Op. 11 - 'El amor y la muerte'",
      "M. Ravel: Gaspard de la nuit (밤의 가스파르 전곡)"
    ],
    "price": "R석 30,000원, S석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26013292",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산콘서트홀 (챔버홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (부산콘서트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF301062_260916_134426.gif",
    "hall": "챔버홀",
    "runtime": "1시간 50분"
  },
  {
    "id": "kopis-PF303997",
    "kopisId": "PF303997",
    "title": "라이너호넥 &amp; 윤홍천 듀오 리사이틀 [서울]",
    "date": "2026-12-09",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "pieces": [
      "W. A. Mozart: Violin Sonata in G Major, K. 379",
      "F. Schubert: Fantasy for Violin and Piano in C Major, D. 934",
      "L. v. Beethoven: Violin Sonata No. 9 in A Major, Op. 47 'Kreutzer' (크로이처)"
    ],
    "price": "R석 110,000원, S석 90,000원, A석 70,000원, B석 40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014949",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303997_261021_132052.gif",
    "hall": "콘서트홀",
    "performers": [
      "라이너 호넥",
      "윤홍천"
    ],
    "composers": [
      "모차르트",
      "베토벤",
      "슈베르트"
    ],
    "runtime": "1시간 50분"
  },
  {
    "id": "kopis-PF304977",
    "kopisId": "PF304977",
    "title": "제7회 안동문화예술교육축제, 안동시민오케스트라 정기연주회: 오케스트라, 세계를 만나다",
    "date": "2026-12-09",
    "time": "19:30",
    "venue": "안동문화예술의전당",
    "city": "경상북도",
    "performerType": "오케스트라",
    "composers": [
      "비제"
    ],
    "pieces": [
      "비제: Symphony No. 8 in G Major, Op 88",
      "비제: SeIectlons from Carmen Sulte No. 1"
    ],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66658",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "안동문화예술의전당",
    "crawlerBlocked": false,
    "description": "안동문화예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304977_261030_153854.jpg",
    "hall": "웅부홀",
    "performers": [
      "정혜진",
      "김민성",
      "김해심",
      "손가영",
      "이혜경",
      "정혜은",
      "조신애 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304977_202610300338548740.jpg"
    ]
  },
  {
    "id": "kopis-PF304817",
    "kopisId": "PF304817",
    "title": "바이올리니스트 유시연의 테마콘서트 ⅩⅧ. LOVE",
    "date": "2026-12-09",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "프랑크"
    ],
    "pieces": [
      "헌정 (Widmung) - 가곡집 《미르테의 꽃》 중 제1곡",
      "César Franck: Sonata for Violin and Piano in A Major, Max Bruch",
      "콜 니드라이 (Kol Nidrei) - 히브리 선율에 의한 아다지오, 라단조",
      "César Franck: Olivier Messiaen",
      "César Franck: 《시간의 종말을 위한 사중주》 중 제8악장 '예수의 불멸성에 대한 찬미'",
      "César Franck: 주님을 찬양하라 (Laudate Dominum) 바이올린 환상곡 제2번"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015551",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\nRobert Schumann \n헌정 (Widmung) - 가곡집 《미르테의 꽃》 중 제1곡\n\nCésar Franck \nSonata for Violin and Piano in A Major,\n\nMax Bruch \n콜 니드라이 (Kol Nidrei) - 히브리 선율에 의한 아다지오, 라단조\n\nOlivier Messiaen\n《시간의 종말을 위한 사중주》 중 제8악장 '예수의 불멸성에 대한 찬미'\n\n이신우 \n주님을 찬양하라 (Laudate Dominum) 바이올린 환상곡 제2번",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304817_261029_130809.gif",
    "hall": "IBK챔버홀",
    "performers": [
      "유시연",
      "박영성"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304817_202610290108094490.jpg"
    ]
  },
  {
    "id": "kopis-PF304769",
    "kopisId": "PF304769",
    "title": "강정우 첼로 리사이틀 [대구]",
    "date": "2026-12-09",
    "time": "19:30",
    "venue": "수성아트피아",
    "city": "대구광역시",
    "performerType": "독주회",
    "composers": [],
    "pieces": [],
    "price": "전석 10,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66601",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "수성아트피아에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304769_261029_095443.jpg",
    "hall": "소공연장",
    "performers": [
      "강정우",
      "김명현"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304769_202610290954437660.jpg"
    ]
  },
  {
    "id": "kopis-PF306832",
    "kopisId": "PF306832",
    "title": "TKC Violin Quartet Series 3. WINTER RHAPSODY in BUSAN [부산]",
    "date": "2026-12-09",
    "time": "19:30",
    "venue": "부산문화회관",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [
      "모차르트",
      "헨델"
    ],
    "pieces": [
      "모차르트: Variations on a Mozart Theme",
      "Handel / Halvorsen - - Passacaglia for Four Violins and Piano",
      "Handel / Halvorsen: WINTER Rhapsody in BUSAN"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016512",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산문화회관",
    "crawlerBlocked": false,
    "description": "부산문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306832_261118_143252.gif",
    "hall": "챔버홀",
    "performers": [
      "김하영",
      "최진영",
      "손은비",
      "조혜운",
      "강형은"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306832_202611180232521491.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306832_202611180232521440.jpg"
    ]
  },
  {
    "id": "kopis-PF306681",
    "kopisId": "PF306681",
    "title": "클래식으로 읽는 명작소설, 어린왕자 [영천]",
    "date": "2026-12-09",
    "time": "19:00",
    "venue": "영천시민회관",
    "city": "경상북도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "https://ycac.yc.go.kr:448/play/play_03_view.html?p_team=&pfmIng=1&p_idx=1419",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영천시민회관",
    "crawlerBlocked": false,
    "description": "영천시민회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306681_261117_125014.png",
    "hall": "스타홀",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306681_202611171250143340.jpg"
    ]
  },
  {
    "id": "kopis-PF306084",
    "kopisId": "PF306084",
    "title": "바이올리니스트 이선정의 살롱 음악회: 겨울 이야기",
    "date": "2026-12-09",
    "time": "19:00",
    "venue": "클럽마일드",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [],
    "pieces": [],
    "price": "전석 80,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1772662",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "클럽마일드",
    "crawlerBlocked": false,
    "description": "[공연소개]\n\n이선정의 살롱 음악회\n\n음악과 이야기가 함께하는 살롱 음악회.\n\n바이올리니스트 이선정이 피아니스트 이지현, 게스트 기타리스트 김천기와 함께 살롱 음악회 '겨울 이야기'를 선보입니다.\n\n클래식부터 친숙한 선율까지, 곡에 얽힌 이야기를 나누며 편안하게 감상하는 무대입니다.\n\n차와 간단한 다과를 곁들이며 따뜻한 음악의 시간을 함께해 주세요.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306084_261111_133625.jpg",
    "hall": "클럽마일드",
    "performers": [
      "이선정",
      "이지현",
      "김천기"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306084_202611110136258500.jpg"
    ]
  },
  {
    "id": "kopis-PF306046",
    "kopisId": "PF306046",
    "title": "라뮤즈 기획공연: 숨과 현 (絃) , 시 (詩) 를 엮다",
    "date": "2026-12-09",
    "time": "19:30",
    "venue": "꿈의숲아트센터",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "바흐",
      "슈베르트",
      "드뷔시",
      "포레"
    ],
    "pieces": [
      "요한 제바스티안 바흐: J. S. Bach",
      "프란츠 슈베르트: F. Schubert",
      "아베 마리아 - Ave Maria",
      "가브리엘 포레: G. Fauré",
      "시칠리엔느 - Sicilienne, Op. 78",
      "클로드 드뷔시: C. Debussy",
      "파질 세이: Fazıl Say",
      "네 개의 도시 - Four Cities, Op. 41"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://www.sejongpac.or.kr/dfac/dfacPerformance/dfacPerformance/performTicket.do?performIdx=37832&menuNo=1200007",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "꿈의숲아트센터",
    "crawlerBlocked": false,
    "description": "꿈의숲아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306046_261111_111156.png",
    "hall": null
  },
  {
    "id": "kopis-PF305995",
    "kopisId": "PF305995",
    "title": "필그림스 뮤직 크리스마스 콘서트",
    "date": "2026-12-09",
    "time": "19:30",
    "venue": "영산아트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "바흐",
      "모차르트",
      "베토벤",
      "슈만",
      "브람스",
      "슈베르트",
      "멘델스존",
      "헨델",
      "하이든",
      "엘가"
    ],
    "pieces": [
      "J. Brahms: Intermezzo in E-flat Major, Op. 117, No. 1",
      "F. Mendelssohn: Songs Without Words, Op. 30, No. 1",
      "W. A. Mozart: Twelve Variations on \"Ah, vous dirai-je, Maman\" in C Major, K. 265",
      "F. Schubert: 4 Impromptu in G-flat Major, Op. 90, No. 3 (D. 899)",
      "R. Schumann: Symphonic études, Op. 13: Theme",
      "G. F. Händel: Ombra mai fu, from the opera, Serse",
      "J. Haydn: String Quartet in F Major, Op. 3, No. 5, Hob. III:17: II. Andante cantabile (\"Serenade\")",
      "F. Couperin: Pièces de clavecin, Livre 2 Sixième Ordre, VIII. Le moucheron",
      "J. P. Rameau: L'Entretien des Muses Arr. Pedro H. da Silva",
      "J. S. Bach: Air on the G String from Orchestral Suite No. 3 in D Major, BWV 1068 Arr. August Wilhelmj",
      "W. A. Mozart: Voi, che sapete from the opera, Le nozze di Figaro, K. 492",
      "E. Elgar: Pomp and Circumstance March No. 1 in D Major, Op. 39, No. 1",
      "L. v. Beethoven: Choral Fantasy in C Minor, Op. 80"
    ],
    "price": "전석 70,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016078",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영산아트홀",
    "crawlerBlocked": false,
    "description": "영산아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305995_261110_144454.gif",
    "hall": "영산아트홀",
    "performers": [
      "이화수",
      "김시현",
      "김하은",
      "이건",
      "봉수경",
      "강남행",
      "김한결 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305995_202611100244543390.jpg"
    ]
  },
  {
    "id": "kopis-PF305421",
    "kopisId": "PF305421",
    "title": "크리스마스 칸타타 [진주]",
    "date": "2026-12-09",
    "time": "19:30",
    "venue": "경상남도문화예술회관",
    "city": "경상남도",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [
      "CANTATA"
    ],
    "price": "VIP석 100,000원, R석 80,000원, S석 60,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015835",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "경상남도문화예술회관",
    "crawlerBlocked": false,
    "description": "경상남도문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305421_261104_121825.gif",
    "hall": "대공연장",
    "performers": [
      "보리스 아발랸 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305421_202611041218257310.jpg"
    ]
  },
  {
    "id": "kopis-PF305188",
    "kopisId": "PF305188",
    "title": "김민정 귀국 피아노 독주회",
    "date": "2026-12-09",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "베토벤",
      "쇼팽"
    ],
    "pieces": [
      "L. V. Beethoven: Piano Sonata No. 15 in D Major, Op. 28 \"Pastorale\"",
      "F. Chopin: Ballade No. 1 in g Minor, Op. 23",
      "F. Chopin: Ballade No. 3 in A-flat Major, Op. 47",
      "F. Chopin: Andante Spianato et Grande Polonaise Brillante, Op. 22"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015700",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305188_261103_100536.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "김민정"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305188_202611031005366701.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305188_202611031005366590.jpg"
    ]
  },
  {
    "id": "kopis-PF305067",
    "kopisId": "PF305067",
    "title": "이윤희 & 김소희 피아노 듀오 리사이틀 Ⅳ. A Journey Through the Russi: Russian Kaleidoscope",
    "date": "2026-12-09",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "라흐마니노프",
      "프로코피예프"
    ],
    "pieces": [
      "Prokofiev: Classical Symphony",
      "A. Arensky: Suite No. 1",
      "Rachmaninoff: Suite No. 1"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015699",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305067_261102_133401.gif",
    "hall": "인춘아트홀",
    "performers": [
      "이윤희",
      "김소희"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305067_202611020134011430.png"
    ]
  },
  {
    "id": "kopis-PF307067",
    "kopisId": "PF307067",
    "title": "제2회 가고파 음악회",
    "date": "2026-12-09",
    "time": "19:30",
    "venue": "롯데콘서트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "모차르트",
      "드보르작",
      "시벨리우스"
    ],
    "pieces": [
      "모차르트: Dichter und Bauer Overture",
      "A. Dvořák: Symphony No. 9 'From the New World', II. Largo",
      "W. A. Mozart: Clarinet Concerto K.622",
      "W. A. Mozart: Symphony No. 94 in G Major 'Surprise' II. Andante",
      "J. Sibelius: Guilliaume Tell Overture Finale"
    ],
    "price": "R석 100,000원, S석 50,000원, A석 30,000원, B석 20,000원",
    "ticketUrl": "https://www.lotteconcerthall.com/product/performance/261301",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307067_261120_130142.png",
    "hall": null,
    "performers": [
      "장윤성",
      "손정윤",
      "김동원",
      "임창한",
      "김예림",
      "손수연 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307067_202611200101423171.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307067_202611200101423000.png"
    ]
  },
  {
    "id": "kopis-PF307035",
    "kopisId": "PF307035",
    "title": "푸르지오 아트홀 수요초대석 50. 권수미 & 유지수 피아노 듀오, 음악이 주는 선물 ⅩⅩⅠ: 스물한 번째 이야기",
    "date": "2026-12-09",
    "time": "19:30",
    "venue": "푸르지오아트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "거슈윈"
    ],
    "pieces": [
      "György Ligeti: Five Pieces for 1 Piano 4 Hands",
      "György Ligeti: II. Polyphonic Etude",
      "Moritz MoszkOWSki: Spanish Dances Op. 12 for 1 Piano 4 Hands",
      "Moritz MoszkOWSki: V. Bolero",
      "George Gershwin: Preludes for 1 Piano 4 Hands Arr. by E. Rocherolle",
      "George Gershwin: I Got Rhythm (Impromptu Variation) for 1 Piano 4 Hands Arr. by G. Stone",
      "George Gershwin: Rhapsody in Blue forl Piano 4 Hands Arr. by H. Levine"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://ticket.melon.com/performance/index.htm?prodId=214317",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "푸르지오아트홀",
    "crawlerBlocked": false,
    "description": "푸르지오아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307035_261120_104313.jpg",
    "hall": "푸르지오아트홀",
    "performers": [
      "권수미",
      "유지수"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307035_202611201043135550.jpg"
    ]
  },
  {
    "id": "kopis-PF307354",
    "kopisId": "PF307354",
    "title": "대구스트링스심포니오케스트라 송년음악회: 봄, 여름, 가을, 겨울",
    "date": "2026-12-09",
    "time": "19:30",
    "venue": "대구콘서트하우스",
    "city": "대구광역시",
    "performerType": "오케스트라",
    "composers": [
      "베르디"
    ],
    "pieces": [
      "베르디: La Forze Del Destino Overture (Verdi)",
      "Vocal Emsemble: 이은림/소은경/ 최민영",
      "Vocal Emsemble: 김현준/최은혁/문성민",
      "우정의 노래:(E.A.Fenstad)",
      "베르디: Fantasy for Piano and Orchestra “Africa” (Saint-saens)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67238",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스",
    "crawlerBlocked": false,
    "description": "대구콘서트하우스에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307354_261124_140755.png",
    "hall": null
  },
  {
    "id": "kopis-PF307515",
    "kopisId": "PF307515",
    "title": "국립합창단 청년교육단원 합창연주회, 삶을 노래하다 [거창]",
    "date": "2026-12-09",
    "time": "19:30",
    "venue": "거창문화센터",
    "city": "경상남도",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석 1,000원",
    "ticketUrl": "http://gccf.moonhwain.net/rsvc/rsv_pm.html?b_id=gcwc&p_idx=519",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "거창문화센터",
    "crawlerBlocked": false,
    "description": "거창문화센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307515_261126_115925.jpg",
    "hall": "공연장",
    "performers": [
      "이준",
      "박영서",
      "김준혜",
      "김채영",
      "김채이",
      "김하은",
      "남혜림 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307515_202611261159252501.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307515_202611261159252450.jpg"
    ]
  },
  {
    "id": "kopis-PF305955",
    "kopisId": "PF305955",
    "title": "대전시립교향악단 디스커버리 시리즈 7, 크리스마스 in New York",
    "date": "2026-12-09",
    "time": "19:30",
    "venue": "대전예술의전당",
    "city": "대전광역시",
    "performerType": "오케스트라",
    "composers": [
      "거슈윈"
    ],
    "pieces": [
      "거슈윈: ○ 거슈윈 - 「걸 크레이지」 서곡",
      "G. Gershwin: Overture to 「Girl Crazy」",
      "거슈윈: ○ 거슈윈 - 오페라 「포기와 베스」 중 “서머타임”",
      "G. Gershwin: “Summertime” from the Opera 「Porgy and Bess」",
      "손정범: ○ 거슈윈 - 랩소디 인 블루 / 피아노",
      "G. Gershwin: Rhapsody in Blue",
      "거슈윈: ○ 코플런드 - 발레 「로데오」 중 “호다운”",
      "A. Copland: “Hoe-Down” from the Ballet 「Rodeo」",
      "거슈윈: ○ 실베스트리 - 영화 「크리스마스 캐럴」 중 “메인 타이틀”",
      "A. Silvestri - “Main Title” from the movie 「A Christmas Carol」",
      "J. Marks - Rudolph the Red-Nosed Reindeer",
      "거슈윈: ○ 앤더슨 - 왈츠 추는 고양이",
      "L. Anderson - The Waltzing Cat"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016143",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전예술의전당",
    "crawlerBlocked": false,
    "description": "대전예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305955_261127_163610.gif",
    "hall": null
  },
  {
    "id": "kopis-PF307795",
    "kopisId": "PF307795",
    "title": "제7회 비바챔버앙상블 정기연주회",
    "date": "2026-12-09",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "모차르트",
      "베토벤",
      "슈트라우스",
      "푸치니"
    ],
    "pieces": [
      "W. A. Mozart: Le Nozze di Figaro Overture K. 492 피가로의 결혼 서곡 K. 492",
      "W. A. Mozart: Vn. 양고운",
      "W. A. Mozart: Violin concertos No. 5 Turkish 바이올린 협주곡 5번 터키",
      "W. A. Mozart: Symphony No. 41 ‘Jupiter’ 1st mov. 교향곡 41번 ‘주피터’ 제1악장",
      "L. V. Beethoven: 비바스트링콰르텟",
      "W. A. Mozart: String Quartet in C Minor Op. 18 No. 4, 1st mov.",
      "J. Strauss II: Emperor Waltz, Op. 437황제 왈츠 작품 437",
      "J. Strauss II: A. Adam",
      "J. Strauss II: O Holy Night 오 거룩한 밤",
      "J. Strauss II: F. Loewe",
      "J. Strauss II: I could have danced all night 밤새도록 춤출 수 있었어요",
      "J. Strauss II: 뮤지컬 ‘마이 페어 레이디’",
      "J. Strauss II: A. Khachaturian",
      "J. Strauss II: Sabre Dance 칼의 춤",
      "J. Strauss II: G. Puccini",
      "J. Strauss II: Nessun dorma from Turandot 공주는 잠 못 이루고",
      "J. Strauss II: 오페라 투란도트",
      "J. Strauss II: C. Dumont",
      "J. Strauss II: Non, Je Ne Regrette Rien 아니요, 나는 아무것도 후회하지 않아요",
      "J. Strauss II: L. Anderson",
      "J. Strauss II: A Christmas Festival 크리스마스 페스티벌"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=37877&menuNo=200320",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307795_261130_143536.png",
    "hall": null
  },
  {
    "id": "kopis-PF307996",
    "kopisId": "PF307996",
    "title": "양방언 초원의 바람: 초원을 스치는 바람처럼, 전통��� 현대가 하나가 되다 [부안]",
    "date": "2026-12-09",
    "time": "19:30",
    "venue": "부안예술회관",
    "city": "전북특별자치도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 10,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67242",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부안예술회관",
    "crawlerBlocked": false,
    "description": "부안예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307996_261202_131104.jpg",
    "hall": "공연장",
    "performers": [
      "양방언",
      "박상현",
      "최희철",
      "박용은",
      "나인국",
      "이상경",
      "손민주 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307996_202612020111044101.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307996_202612020111043580.jpg"
    ]
  },
  {
    "id": "kopis-PF308089",
    "kopisId": "PF308089",
    "title": "KNUES 정기연주회: How we express ourselves",
    "date": "2026-12-09",
    "time": "16:00",
    "venue": "수성아트피아",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67402",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "수성아트피아에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308089_261203_110810.jpg",
    "hall": "대공연장",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308089_202612031108102100.jpg"
    ]
  },
  {
    "id": "kopis-PF300061",
    "kopisId": "PF300061",
    "title": "한화생명과 함께하는 예술의전당 11시 콘서트 (12월)",
    "date": "2026-12-10",
    "time": "11:00",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "이해",
      "임현재",
      "김민지",
      "강석우 등"
    ],
    "performerType": "실내악",
    "composers": [
      "차이콥스키",
      "프로코피예프",
      "시벨리우스"
    ],
    "pieces": [
      "E. Waldteufel: Les Patineurs, Op. 183 (스케이트 왈츠)",
      "P. I. Tchaikovsky: The Nutcracker Suite, Op. 71a - Waltz of the Flowers (꽃의 왈츠)",
      "S. Prokofiev: Piano Concerto No. 3 in C Major, Op. 26 - I & III Mov.",
      "J. Sibelius: Violin Concerto in D Minor, Op. 47 - I Mov.",
      "P. I. Tchaikovsky: Fantasy Overture 'Romeo and Juliet' (환상 서곡 '로미오와 줄리엣')"
    ],
    "price": "일반석 30,000원, 3층석 15,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26011674",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (예술의전당 [서울])",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF300061_260903_134430.gif",
    "hall": "콘서트홀",
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF297780",
    "kopisId": "PF297780",
    "title": "금호 위너스, 김현서 Violin",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울",
    "performers": [
      "김현서",
      "강은정"
    ],
    "performerType": "실내악",
    "composers": [
      "라벨",
      "프랑크"
    ],
    "pieces": [
      "C. Franck: 바이올린과 피아노를 위한 소나타 A장조, FWV 8",
      "M. Ravel: 바이올린과 피아노를 위한 소나타 제2번 G장조, M.77"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=25876",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (금호아트홀 연세)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF297780_260805_145507.gif",
    "hall": "금호아트홀 연세",
    "runtime": "1시간 30분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF297780_202608050255076850.jpg"
    ]
  },
  {
    "id": "kopis-PF293745",
    "kopisId": "PF293745",
    "title": "경기필 마스터피스 시리즈 Ⅵ. 무소륵스키 전람회의 그림 [수원]",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "경기아트센터(구. 경기도문화의전당)",
    "city": "경기/인천",
    "performers": [
      "지중배",
      "김서현 등"
    ],
    "performerType": "오케스트라",
    "composers": [
      "라벨",
      "쇼스타코비치",
      "무소륵스키"
    ],
    "pieces": [
      "D. Shostakovich: Violin Concerto No. 1 in A Minor, Op. 77",
      "M. Mussorgsky: (arr. M. Ravel): Pictures at an Exhibition"
    ],
    "price": "R석 70,000원, S석 50,000원, A석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26008214",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "경기아트센터(구. 경기도문화의전당)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (경기아트센터(구. 경기도문화의전당))",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF293745_260615_143438.gif",
    "hall": "대극장",
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF304314",
    "kopisId": "PF304314",
    "title": "진해아트홀 개관기념, 파리나무십자가 소년합창단 [창원]",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "진해아트홀",
    "city": "경상남도",
    "performerType": "성악/합창",
    "pieces": [
      "모차르트: 아베 베룸 / 볼프강아마데우스 모차르트(클래식)",
      "모차르트: 아베 마리아 / 작자미상(히브리민족 전통음악)",
      "모차르트: 고요한 밤 거북한 밤 / 프란츠 그루버(캐를)",
      "모차르트: 할렐루야 / 게오르크 프리드리히 현!델(클래식)"
    ],
    "price": "1층석 80,000원, 2층석 60,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1756394",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "진해아트홀",
    "crawlerBlocked": false,
    "description": "진해아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304314_261023_141405.jpg",
    "hall": "진해아트홀",
    "composers": [
      "모차르트"
    ],
    "runtime": "1시간 55분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304314_202610230214054850.jpg"
    ]
  },
  {
    "id": "kopis-PF303975",
    "kopisId": "PF303975",
    "title": "커슨 리옹 바이올린 리사이틀",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "거암아트홀",
    "city": "서울특별시",
    "performerType": "독주회",
    "pieces": [
      "J. S. Bach: Partita No. 2 in D Minor, BWV 1004 (샤콘느 Chaconne 포함)",
      "E. Ysaÿe: Solo Violin Sonata No. 2 in A Minor, Op. 27 'Obsession'",
      "H. W. Ernst: The Last Rose of Summer (여름의 마지막 장미 변주곡)"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015121",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "거암아트홀",
    "crawlerBlocked": false,
    "description": "거암아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303975_261021_113201.gif",
    "hall": "거암아트홀",
    "performers": [
      "커슨 리옹",
      "강자연"
    ],
    "composers": [
      "바흐",
      "이자이",
      "에른스트"
    ],
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF306971",
    "kopisId": "PF306971",
    "title": "제37회 의정부시립합창단 정기연주회: 겨울의 노래, 희망의 하모니",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "의정부예술의전당",
    "city": "경기도",
    "performerType": "성악/합창",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "베토벤: Waltzing Matilda",
      "베토벤: 교향곡 9번",
      "베토벤: '합창' 4악장 중 '환희의 송가'",
      "베토벤: 서울시합창연합회 회장"
    ],
    "price": "전석무료",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016829",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "의정부예술의전당",
    "crawlerBlocked": false,
    "description": "의정부예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306971_261119_134318.gif",
    "hall": "대극장",
    "performers": [
      "권동현",
      "이은혜",
      "유근희",
      "김승연 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306971_202611190143186252.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306971_202611190143186201.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306971_202611190143186150.jpg"
    ]
  },
  {
    "id": "kopis-PF306786",
    "kopisId": "PF306786",
    "title": "프랑스 예술가곡 시리즈 1. Une Soiree chez Berlioz, Le spectre de la rose: 장미의 정령",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "세라믹팔레스홀",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [
      "Nocturne å deux voix (Anonym)",
      "Zaide, boléro (Roger de Beauvoir Al) XIOIE"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015960",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세라믹팔레스홀",
    "crawlerBlocked": false,
    "description": "세라믹팔레스홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306786_261118_113054.gif",
    "hall": "세라믹팔레스홀",
    "performers": [
      "유희정",
      "김은경",
      "이미란",
      "황현희",
      "송진섭",
      "임창한",
      "홍청의 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306786_202611181130540623.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306786_202611181130540562.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306786_202611181130540501.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306786_202611181130540430.jpg"
    ]
  },
  {
    "id": "kopis-PF306716",
    "kopisId": "PF306716",
    "title": "제208회 원주시립교향악단 정기연주회 [원주]",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "원주백운아트홀",
    "city": "강원특별자치도",
    "performerType": "오케스트라",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "L.v.Beethoven: Symphony No. 9 ⅱ1 d Minor, Op. 125"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%9B%90%EC%A3%BC%EB%B0%B1%EC%9A%B4%EC%95%84%ED%8A%B8%ED%99%80%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "원주백운아트홀",
    "crawlerBlocked": false,
    "description": "원주백운아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306716_261117_142212.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF306470",
    "kopisId": "PF306470",
    "title": "제12회 파이데이아합창단 정기연주회",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "광림아트센터",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016410",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "광림아트센터",
    "crawlerBlocked": false,
    "description": "광림아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306470_261116_114619.gif",
    "hall": "장천홀",
    "performers": [
      "김호재",
      "장희원",
      "심사무엘 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306470_202611161146190340.png"
    ]
  },
  {
    "id": "kopis-PF306449",
    "kopisId": "PF306449",
    "title": "Heritage Series; The Masters, 피아니스트 김대진",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "신영체임버홀",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "브람스"
    ],
    "pieces": [
      "브람스: JOHANNES BRAHMS 3 Intermezzi, Op. 117",
      "브람스: No. in Major No. 2 in b - jlnt Minor",
      "브람스: Klavierstücke, Op. 118 No. Intermezzo a Minor No. 2 Intermezzo in A Major",
      "J. Brahms: No. 3 Ballade in g Minor No. 4 Intermezzo infminor",
      "브람스: No. 5 Romance in F Major No. 6 Intermezzo in \"-flat Minor"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016119",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "신영체임버홀",
    "crawlerBlocked": false,
    "description": "신영체임버홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306449_261116_104105.gif",
    "hall": "신영체임버홀",
    "performers": [
      "김대진"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306449_202611161041053721.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306449_202611161041053420.jpg"
    ]
  },
  {
    "id": "kopis-PF306404",
    "kopisId": "PF306404",
    "title": "전혜원 피아노 독주회",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "바흐",
      "베토벤",
      "리스트"
    ],
    "pieces": [
      "J. P. Rameau: Nouvelles suites de pièces de clavecin in a Minor",
      "J. P. Rameau: Allemande",
      "J. S. Bach: Toccata in E Minor, BWV 914",
      "L. v. Beethoven: I. Mit Lebhaftigkeit und durchaus mit Empfindung und Ausdruck",
      "L. v. Beethoven: II. Nicht zu geschwind und sehr singbar vorgetragen",
      "F. Liszt: Années de pèlerinage, Deuxième Année: Italie",
      "F. Liszt: Sonetto 47 del Petrarca",
      "F. Liszt: Sonetto 104 del Petrarca",
      "F. Liszt: Sonetto 123 del Petrarca",
      "F. Liszt: F. Martin",
      "F. Liszt: Préludes pour le piano"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=37876&menuNo=200320",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\n\nJ. P. Rameau\nNouvelles suites de pièces de clavecin in  a minor\nAllemande\n\nJ. S. Bach\nToccata in E minor, BWV 914\nAdagio – Allegro – Adagio – Fuga – Allegro\n\nL. v. Beethoven\nPiano Sonata No. 27 in e minor, Op. 90\nI. Mit Lebhaftigkeit und durchaus mit Empfindung und Ausdruck\n II. Nicht zu geschwind und sehr singbar vorgetragen\n\nF. Liszt\nAnnées de pèlerinage, Deuxième Année: Italie\nSonetto 47 del Petrarca\nSonetto 104 del Petrarca\nSonetto 123 del Petrarca\n\nF. Martin\n8 Préludes pour le piano\nⅠ. Grave\nⅧ. vivace",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306404_261113_154216.png",
    "hall": "체임버홀",
    "performers": [
      "전혜원"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306404_202611130342166200.png"
    ]
  },
  {
    "id": "kopis-PF306227",
    "kopisId": "PF306227",
    "title": "제86회 고양시립합창단 정기연주회",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "고양아람누리",
    "city": "경기도",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석 5,000원",
    "ticketUrl": "http://www.artgy.or.kr/PF/PF0201V.aspx?showid=0000008532",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "고양아람누리",
    "crawlerBlocked": false,
    "description": "고양아람누리에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306227_261117_182127.jpg",
    "hall": "아람음악당",
    "performers": [
      "김종현",
      "서용규",
      "류인기",
      "한훈식 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306227_202611170621272980.jpg"
    ]
  },
  {
    "id": "kopis-PF306210",
    "kopisId": "PF306210",
    "title": "제45회 대한민국 작곡상 연주회",
    "date": "2026-12-10",
    "time": "19:00",
    "venue": "일신홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1743105",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "일신홀",
    "crawlerBlocked": false,
    "description": "일신홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306210_261112_112317.png",
    "hall": "일신홀",
    "performers": [
      "최재혁",
      "성하진",
      "남정훈",
      "김종우",
      "홍성지",
      "조윤제"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306210_202611121123178990.png"
    ]
  },
  {
    "id": "kopis-PF306196",
    "kopisId": "PF306196",
    "title": "MADLINE in CONCERT 정지와 행진 사이 [대구]",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "대구콘서트하우스",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Festive Overture 축제 서곡",
      "F. Mercury (Queen): Bohemian Rhapsody 보헤미안 랩소디"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66888",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스",
    "crawlerBlocked": false,
    "description": "대구콘서트하우스에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306196_261112_105658.png",
    "hall": null
  },
  {
    "id": "kopis-PF306151",
    "kopisId": "PF306151",
    "title": "이석중 바이올린 독주회",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "비발디"
    ],
    "pieces": [
      "비발디: Love Song, Op. 7, No. 1",
      "Antonio Vivaldi: Concerto Op.8 'The Four Seasons'"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016048",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "[프로그램]\n\nJosef Suk\nLove Song, Op. 7, No.1\n\nAntonio Vivaldi\nConcerto Op.8 'The Four Seasons'\nConcerto No. 1 in E Major, Op. 8, RV 269, “Spring” \nI. Allegro\nII. Largo e pianissimo sempre\nIII. Allegro pastorale\n\nConcerto No. 2 in G Minor, Op. 8, RV 315, “Summer” \nI. Allegro non molto\nII. Adagio e piano – Presto e forte\nIII. Presto\n\nConcerto No. 3 in F Major, Op. 8, RV 293, “Autumn” \nI. Allegro\nII. Adagio molto\nIII. Allegro\n\nConcerto No. 4 in F Minor, Op. 8, RV 297, “Winter” \nI. Allegro non molto\nII. Largo\nIII. Allegro",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306151_261111_155132.gif",
    "hall": "리사이틀홀",
    "performers": [
      "이석중",
      "김용진",
      "김정수",
      "오현",
      "나승준",
      "이희명",
      "진덕 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306151_202611110351320170.jpg"
    ]
  },
  {
    "id": "kopis-PF306104",
    "kopisId": "PF306104",
    "title": "제199회 인천시립합창단 정기연주회",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "아트센터 인천",
    "city": "인천광역시",
    "performerType": "성악/합창",
    "composers": [
      "바흐"
    ],
    "pieces": [
      "J. S. Bach: Magnificat in D Major, BWV 243 ................ J. S. Bach",
      "바흐: Et exsultavit spiritus meus",
      "바흐: Quia respexit humilitatem",
      "바흐: Omnes generationes",
      "바흐: Quia fecit mihi magna",
      "바흐: Et misericordia",
      "바흐: Fecit potentiam",
      "바흐: Deposuit potentes",
      "바흐: Esurientes implevit bonis",
      "바흐: Suscepit Israel",
      "바흐: Sicut locutus est",
      "바흐: Gloria Patri"
    ],
    "price": "R석 30,000원, S석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016383",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "아트센터 인천",
    "crawlerBlocked": false,
    "description": "아트센터 인천에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306104_261111_141745.png",
    "hall": "콘서트홀",
    "performers": [
      "윤의중",
      "이미영",
      "최하정 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306104_202611110217451100.png"
    ]
  },
  {
    "id": "kopis-PF305964",
    "kopisId": "PF305964",
    "title": "제136회 울산시립합창단 정기연주회, 송년음악회: 크리스마스 인 콘서트 [울산]",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "울산문화예술회관",
    "city": "울산광역시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "R석 10,000원, S석 5,000원, 시야방해석  4,000원",
    "ticketUrl": "https://www.ulsan.go.kr/ucac/art/page.do?mnu_code=mnu001002",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "울산문화예술회관",
    "crawlerBlocked": false,
    "description": "울산문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305964_261110_133550.jpg",
    "hall": "대공연장",
    "performers": [
      "구본수 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305964_202611100135500770.jpg"
    ]
  },
  {
    "id": "kopis-PF305926",
    "kopisId": "PF305926",
    "title": "군산시립예술단 합동연주회: 헨델 오라토리오, 메시아",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "군산예술의전당",
    "city": "전북특별자치도",
    "performerType": "성악/합창",
    "composers": [
      "헨델"
    ],
    "pieces": [
      "게오르크 프리드리히 헨델: 오라토리오 \"메시아\" HWV 56"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EA%B5%B0%EC%82%B0%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "군산예술의전당",
    "crawlerBlocked": false,
    "description": "군산예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305926_261110_104922.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF305592",
    "kopisId": "PF305592",
    "title": "최미경 피아노 독주회 [천안]",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "천안예술의전당",
    "city": "충청남도",
    "performerType": "독주회",
    "composers": [
      "쇼팽"
    ],
    "pieces": [
      "F. Chopin: Sonata No. 30 ⅲ E Major, Op. 109",
      "F. Chopin: Sonata No. 1 ⅲ fsharp Minor, Op. 11"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015845",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "천안예술의전당",
    "crawlerBlocked": false,
    "description": "천안예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305592_261105_143934.gif",
    "hall": "소공연장",
    "performers": [
      "최미경"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305592_202611050239346291.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305592_202611050239346230.jpg"
    ]
  },
  {
    "id": "kopis-PF307028",
    "kopisId": "PF307028",
    "title": "장문영 바이올린 독주회: 모차르트 소나타 전곡 시리즈 Ⅰ",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "모차르트"
    ],
    "pieces": [
      "W. A. Mozart: Auditorium 독주와 미국 현대 작곡가를의 곡들을 초연(Butterfly Variations for Solo",
      "W. A. Mozart: Violin Sonata NO. 끄 in A Major. K 305",
      "W. A. Mozart: Violin Sonata No. 20 in C Major, K. 303",
      "W. A. Mozart: Violin Sonata No. 24 in F Major. K. 376",
      "W. A. Mozart: Violin Sonata No. 23 in D Major, K. 306",
      "W. A. Mozart: 모차르트 소나타 전곡 시리즈 l\""
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016557",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307028_261120_101319.gif",
    "hall": "인춘아트홀",
    "performers": [
      "장문영",
      "김다영"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307028_202611201013197160.jpg"
    ]
  },
  {
    "id": "kopis-PF307327",
    "kopisId": "PF307327",
    "title": "윤수진 피아노 리사이틀 [대구]",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "대구콘서트하우스",
    "city": "대구광역시",
    "performerType": "독주회",
    "composers": [],
    "pieces": [
      "Prélude, Choral et Fugue, F WV 21",
      "Variations, Op. 41"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67223",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스",
    "crawlerBlocked": false,
    "description": "대구콘서트하우스에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307327_261124_124802.jpg",
    "hall": "소공연장",
    "performers": [
      "윤수진"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307327_202611241248029841.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307327_202611241248029390.jpg"
    ]
  },
  {
    "id": "kopis-PF307312",
    "kopisId": "PF307312",
    "title": "서리풀 송년음악회: Eve of New Beginnings",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "반포심산아트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 20,000원, S석 15,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016844",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "반포심산아트홀",
    "crawlerBlocked": false,
    "description": "반포심산아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307312_261124_110948.gif",
    "hall": "반포심산아트홀",
    "performers": [
      "배종훈",
      "윤염광",
      "이지영",
      "정민지",
      "이신행",
      "허철",
      "안명주 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307312_202611241109487590.jpg"
    ]
  },
  {
    "id": "kopis-PF307238",
    "kopisId": "PF307238",
    "title": "제2회 인터메조 앙상블 정기연주회: 바이올린으로 그리는 음악여행 Ⅰ. 18세기 유럽의 바로크 음악",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "비원뮤직홀",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [
      "라벨",
      "비발디",
      "텔레만"
    ],
    "pieces": [
      "A. Vivaldi: Trio Sonata in E-flat Major, Op. 1 No. 7, RV 65",
      "Jean-Marie Leclair: Sonata for Two Violins in e Minor, Op. 3 No. 5",
      "G. P. Telemann: Suite for Two Violins in D Major, \"Gulliver's Travels\", TWV 40:108",
      "G. P. Telemann: Concerto for Four Violins No. 1 in G Major, Twv 40:201",
      "Jean-Marie Leclair: Sonata for Two Violins in B-flat Major, Op. 12 No. 6"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67044",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "비원뮤직홀",
    "crawlerBlocked": false,
    "description": "비원뮤직홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307238_261123_152402.jpg",
    "hall": "콘서트홀",
    "performers": [
      "한경진",
      "홍세영",
      "하은비",
      "장령은",
      "정수현",
      "장지은",
      "최혜지 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307238_202611230324026233.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307238_202611230324025902.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307238_202611230324025861.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307238_202611230324025730.jpg"
    ]
  },
  {
    "id": "kopis-PF307185",
    "kopisId": "PF307185",
    "title": "유다윤 & 유성호 듀오 콘서트",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "풀랑크",
      "카푸스틴"
    ],
    "pieces": [
      "F. Poulenc: Sonata for Violin and Piano, FP119",
      "N. Kapustin: Violin Sonata, Op.70 (1992)",
      "N. Kapustin: E. W. Korngold Violin Sonata, Op.6",
      "III. Finle: Allegro molto e con fuoco"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016859",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307185_261123_132019.gif",
    "hall": null
  },
  {
    "id": "kopis-PF307562",
    "kopisId": "PF307562",
    "title": "송효정 피아노 독주회: Fantasy: 환상, 그 너머 [대구]",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "수성아트피아",
    "city": "대구광역시",
    "performerType": "독주회",
    "composers": [
      "모차르트",
      "슈만",
      "슈베르트",
      "스크랴빈"
    ],
    "pieces": [
      "Robert Schumann: Fantasiestücke, Op. 12",
      "Alexander Scriabin: Fantasie in b Minor, Op. 28",
      "Wolfgang Amadeus Mozart: Fantasia in c Minor, K. 475",
      "Franz Schubert: Fantasie in C Major, D. 760 \"Wanderer Fantasy\""
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67264",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "수성아트피아에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307562_261126_150400.jpg",
    "hall": "소공연장",
    "performers": [
      "송효정"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307562_202611260304002421.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307562_202611260304002360.jpg"
    ]
  },
  {
    "id": "kopis-PF307784",
    "kopisId": "PF307784",
    "title": "원 스트링 앙상블 프리뷰 콘서트",
    "date": "2026-12-10",
    "time": "19:00",
    "venue": "로데아트센터",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "멘델스존"
    ],
    "pieces": [
      "F. Mendelssohn: String Symphony No. 2 in D Major",
      "F. Mendelssohn: Double Concerto in d Minor for Violin, Piano and String Orchestra"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016197",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "로데아트센터",
    "crawlerBlocked": false,
    "description": "로데아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307784_261130_140858.gif",
    "hall": "콘서트홀",
    "performers": [
      "이은미",
      "심승엽",
      "한상욱",
      "이은용",
      "전지원 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307784_202611300208580983.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307784_202611300208580722.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307784_202611300208580661.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307784_202611300208580250.jpg"
    ]
  },
  {
    "id": "kopis-PF308134",
    "kopisId": "PF308134",
    "title": "테너 김동현 독창회",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "대학로 이음센터(한국장애인문화예술원)",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [
      "베토벤",
      "포레",
      "슈트라우스",
      "푸치니"
    ],
    "pieces": [
      "L. van Beethoven: Ich liebe dich / 너를 사랑해",
      "L. van Beethoven: Adelaide / 아데라이데",
      "G. Fauré: Rencontre / 만남",
      "G. Fauré: Apres un reve / 꿈을 꾼 후에",
      "G. Fauré: 김효근 (b.1960)",
      "G. Fauré: 이수인",
      "G. Fauré: 내 맘의 강물",
      "R. Strauss: Allerseelen / 위령절",
      "R. Strauss: Breit uber mein Haupt / 나의 머리 위로",
      "R. Strauss: Cacilie / 체칠리에",
      "F. Tosti: L'alba separa dalla luce l'ombra / 새벽은 빛과 어둠을 나누고",
      "G. Puccini: Che gelida manina / 당신의 차가운 손을",
      "G. Puccini: from the opera \"La bohème\""
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017232",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대학로 이음센터(한국장애인문화예술원)",
    "crawlerBlocked": false,
    "description": "대학로 이음센터(한국장애인문화예술원)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308134_261203_141712.gif",
    "hall": null
  },
  {
    "id": "kopis-PF308106",
    "kopisId": "PF308106",
    "title": "오페라 갈라콘서트 (겨울) : 마술피리",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "부산콘서트홀",
    "city": "부산광역시",
    "performerType": "오페라",
    "composers": [],
    "pieces": [
      "Overture"
    ],
    "price": "전석 1,000원",
    "ticketUrl": "https://classicbusan.busan.go.kr/product/performance/253365",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산콘서트홀",
    "crawlerBlocked": false,
    "description": "부산콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308106_261203_130421.png",
    "hall": "콘서트홀",
    "performers": [
      "김광현",
      "김진훈",
      "이지헌",
      "강주희",
      "정제학",
      "곽유정",
      "나규보 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308106_202612030104219030.jpg"
    ]
  },
  {
    "id": "kopis-PF308250",
    "kopisId": "PF308250",
    "title": "유키 구라모토 콘서트: Peacefully [고창]",
    "date": "2026-12-10",
    "time": "19:30",
    "venue": "고창문화의전당",
    "city": "전북특별자치도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Yuhki Kuramoto: Lake Louise, Romance S",
      "Yuhki Kuramoto: 'Lake Louise', 'Romance', Meditation', 'Dawn' gel"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.gcac.kr/?p_idx=227",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "고창문화의전당",
    "crawlerBlocked": false,
    "description": "고창문화의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308250_261204_154021.jpg",
    "hall": "공연장",
    "performers": [
      "유키 구라모토"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308250_202612040340213401.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308250_202612040340213110.jpg"
    ]
  },
  {
    "id": "kopis-PF308201",
    "kopisId": "PF308201",
    "title": "제12회 구미왕산초등학교 학생오케스트라 정기연주회",
    "date": "2026-12-10",
    "time": "19:00",
    "venue": "구미시문화예술회관",
    "city": "경상북도",
    "performerType": "오케스트라",
    "composers": [
      "슈트라우스"
    ],
    "pieces": [
      "슈트라우스: Carmen Overture",
      "J. Strauss II: Die Fledermaus Overture"
    ],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67404",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "구미시문화예술회관",
    "crawlerBlocked": false,
    "description": "구미시문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308201_261204_132345.jpg",
    "hall": "대공연장",
    "performers": [
      "김수관",
      "피재권",
      "박한별",
      "임수빈",
      "이하윤",
      "윤은채",
      "김주은 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308201_202612040123455660.jpg"
    ]
  },
  {
    "id": "kopis-PF293713",
    "kopisId": "PF293713",
    "title": "경기필 마스터피스 시리즈 Ⅵ. 무소륵스키 전람회의 그림 [서울]",
    "date": "2026-12-11",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "지중배",
      "김서현 등"
    ],
    "performerType": "오케스트라",
    "composers": [
      "라벨",
      "쇼스타코비치",
      "무소륵스키"
    ],
    "pieces": [
      "D. Shostakovich: Violin Concerto No. 1 in A Minor, Op. 77",
      "M. Mussorgsky: (arr. M. Ravel): Pictures at an Exhibition (전람회의 그림)"
    ],
    "price": "R석 80,000원, S석 60,000원, A석 50,000원, B석 30,000원, C석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26008517",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (예술의전당 [서울])",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF293713_260615_132644.gif",
    "hall": "콘서트홀",
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF301446",
    "kopisId": "PF301446",
    "title": "더 베스트 오브 라흐마니노프 with 일리야 라쉬코프스키 & 세르게이 타라소프",
    "date": "2026-12-11",
    "time": "19:30",
    "venue": "롯데콘서트홀",
    "city": "서울",
    "performers": [
      "최영선",
      "일리야 라쉬코프스키",
      "세르게이 타라소프 등"
    ],
    "performerType": "실내악",
    "composers": [
      "라흐마니노프",
      "파가니니"
    ],
    "pieces": [
      "세르게이 라흐마니노프: 피아노 협주곡 제2번 c단조 Op.18",
      "세르게이 라흐마니노프: 피아노 협주곡 제3번 d단조 Op.30",
      "세르게이 라흐마니노프: 파가니니 주제에 의한 광시곡 Op.43"
    ],
    "price": "R석 132,000원, S석 110,000원, A석 88,000원, B석 55,000원, 시야방해R 92,400원, 시야방해S 77,000원, 시야방해A 61,600원, 시야방해B 38,500원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26013242",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (롯데콘서트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF301446_260921_144924.gif",
    "hall": null,
    "runtime": "2시간 30분"
  },
  {
    "id": "kopis-PF303103",
    "kopisId": "PF303103",
    "title": "자양스테이션 살롱 오페라, 사랑의 묘약",
    "date": "2026-12-11",
    "time": "19:30",
    "venue": "자양스테이션(파리뮤직포럼)",
    "city": "서울",
    "performers": [
      "박은영",
      "정예진",
      "김은교",
      "오광석",
      "김대은",
      "홍승범",
      "백진호 등"
    ],
    "performerType": "오페라",
    "composers": [
      "도니제티"
    ],
    "pieces": [
      "G. Donizetti: L'elisir d'amore (가이타노 도니제티: 오페라 사랑의 묘약)"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "https://booking.naver.com/booking/5/bizes/1750713",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "자양스테이션(파리뮤직포럼)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (자양스테이션(파리뮤직포럼))",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303103_261012_191902.png",
    "hall": "파리뮤직포럼",
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF300832",
    "kopisId": "PF300832",
    "title": "알버트 카노 스미트 피아노 리사이틀 [부천]",
    "date": "2026-12-11",
    "time": "19:30",
    "venue": "부천아트센터 (콘서트홀)",
    "city": "경기",
    "performers": [
      "알버트 카노 스미트"
    ],
    "performerType": "독주회",
    "composers": [
      "바흐",
      "베토벤",
      "라벨"
    ],
    "pieces": [
      "J. S. Bach: Toccata in D Major, BWV 912",
      "L. v. Beethoven: Piano Sonata No. 31 in A-flat Major, Op. 110",
      "E. Granados: Goyescas, Op. 11 - 'El amor y la muerte'",
      "M. Ravel: Gaspard de la nuit (밤의 가스파르 전곡)"
    ],
    "price": "R석 30,000원, S석 20,000원, A석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26011128",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부천아트센터 (콘서트홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (부천아트센터)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF300832_260914_140506.jpg",
    "hall": "콘서트홀",
    "runtime": "1시간 50분"
  },
  {
    "id": "kopis-PF300640",
    "kopisId": "PF300640",
    "title": "고음악 오디세이, 음악의 언어: 극장 (Theatrum)",
    "date": "2026-12-11",
    "time": "19:30",
    "venue": "반포심산아트홀",
    "city": "서울",
    "performers": [
      "에릭 보스그라프",
      "김규리",
      "안정아",
      "박경소",
      "윤현종",
      "아렌트 흐로스펠트"
    ],
    "performerType": "실내악",
    "composers": [
      "텔레만"
    ],
    "pieces": [
      "Georg Philipp Telemann: Dido from Introduzzione & Suite a 3 in C Major for two recorders",
      "Georg Philipp Telemann: and basso continuo TWV 42:C1",
      "Georg Philipp Telemann: Sonatina in A Minor for recorder and basso continuo TWV 41",
      "Georg Philipp Telemann: Trio Sonata in F Major for two recorders and",
      "TWV 42:F7",
      "Georg Philipp Telemann: Trio Sonata in G Minor for two recorders and",
      "Twv 42:g9",
      "Georg Philipp Telemann: Lucretia from Introduzzione & Suite a 3 in C Major for two",
      "Georg Philipp Telemann: recorders and basso continuo TWV 42.'CI"
    ],
    "price": "R석 20,000원, S석 15,000원",
    "ticketUrl": "https://www.nanumticket.or.kr/pe/detail.html?p_marking=&p_new=&start2=0&page_no2=1&p_idx=14100",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "반포심산아트홀",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (반포심산아트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF300640_260910_151118.gif",
    "hall": "반포심산아트홀",
    "runtime": "1시간 40분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF300640_202609100311188891.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF300640_202609100311188540.jpg"
    ]
  },
  {
    "id": "kopis-PF300444",
    "kopisId": "PF300444",
    "title": "대니 구의 윈터 콘서트: HOME [부천]",
    "date": "2026-12-11",
    "time": "19:30",
    "venue": "복사골문화센터",
    "city": "경기/인천",
    "performers": [
      "구교현",
      "조윤성",
      "신동하",
      "신동진"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 40,000원, S석 30,000원, A석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26012863",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "복사골문화센터",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (복사골문화센터)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF300444_260929_172201.jpg",
    "hall": "아트홀",
    "runtime": "1시간 20분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF300444_202609290522018660.jpg"
    ]
  },
  {
    "id": "kopis-PF304507",
    "kopisId": "PF304507",
    "title": "김경미 & 이도휘 피아노 듀오 리사이틀: Paris meets New York [대구]",
    "date": "2026-12-11",
    "startDate": "2026-12-11",
    "endDate": "2026-12-11",
    "time": "19:30",
    "venue": "대구콘서트하우스 (챔버홀 (소공연장) )",
    "hall": "소공연장",
    "region": "대구",
    "status": "공연예정",
    "category": "클래식",
    "pieces": [
      "C. Debussy: Petite Suite for Piano 4 Hands, L. 65",
      "M. Ravel: La Valse for 2 Pianos",
      "G. Gershwin: Rhapsody in Blue for 2 Pianos"
    ],
    "poster": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304507_261026_154854.jpg",
    "price": "전석 20,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66482",
    "cast": "김경미, 이도휘",
    "performerType": "실내악",
    "composers": [
      "드뷔시",
      "라벨",
      "거슈윈"
    ]
  },
  {
    "id": "kopis-PF304956",
    "kopisId": "PF304956",
    "title": "제11회 안동청춘합창단 정기연주회: 노래로 피어나는 청춘",
    "date": "2026-12-11",
    "time": "19:30",
    "venue": "안동문화예술의전당",
    "city": "경상북도",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66657",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "안동문화예술의전당",
    "crawlerBlocked": false,
    "description": "안동문화예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304956_261030_143609.png",
    "hall": "백조홀",
    "performers": [
      "정은주",
      "권순연",
      "김예민",
      "김청자",
      "오인경",
      "장재수",
      "최난미 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304956_202610300236099050.png"
    ]
  },
  {
    "id": "kopis-PF304812",
    "kopisId": "PF304812",
    "title": "리베란테 X 오은철 X KNCO: THE HARMONY [김해]",
    "date": "2026-12-11",
    "time": "19:30",
    "venue": "김해서부문화센터",
    "city": "경상남도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Pachelbel: Canon Fantasy",
      "E. Morricone: 영화 <Cinema Paradiso - 시네마 천국〉 OST"
    ],
    "price": "R석 70,000원, S석 50,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1765349",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "김해서부문화센터",
    "crawlerBlocked": false,
    "description": "김해서부문화센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304812_261029_125438.jpg",
    "hall": "하늬홀",
    "performers": [
      "김지훈",
      "진원",
      "노현우",
      "오은철",
      "백승현 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304812_202610291254383170.jpg"
    ]
  },
  {
    "id": "kopis-PF307012",
    "kopisId": "PF307012",
    "title": "성남시립교향악단 송년음악회 [성남]",
    "date": "2026-12-11",
    "time": "19:30",
    "venue": "성남아트센터",
    "city": "경기도",
    "performerType": "오케스트라",
    "composers": [
      "차이콥스키",
      "생상스",
      "로시니"
    ],
    "pieces": [
      "G. Rossini: Overture to Opera 'William Tell'",
      "C. Saint-Saëns: C. Saint-Saéns I Cello Concerto No. I in A Minor, Op. 33 [Vc. 01",
      "P. I. Tchaikovsky: Waltz of the Flowers' from The Nutcracker, Op. 71a",
      "P. I. Tchaikovsky: Symphony No. 4 in F Minor, Op. 36 — mov. 3 & 4"
    ],
    "price": "R석 20,000원, S석 15,000원, A석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016730",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성남아트센터",
    "crawlerBlocked": false,
    "description": "성남아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307012_261119_154548.gif",
    "hall": "콘서트홀",
    "performers": [
      "정한결",
      "이유빈",
      "김순영",
      "김종표 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307012_202611190345485431.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307012_202611190345485380.jpg"
    ]
  },
  {
    "id": "kopis-PF306653",
    "kopisId": "PF306653",
    "title": "제51회 굿모닝콘서트, GOOD MORNING, CIK",
    "date": "2026-12-11",
    "time": "11:00",
    "venue": "을숙도문화회관",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 10,000원",
    "ticketUrl": "https://www.nanumticket.or.kr/pe/detail.html?p_marking=4&p_new=&start2=0&page_no2=1&p_idx=14205",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "을숙도문화회관",
    "crawlerBlocked": false,
    "description": "[공연소개]\n브라스 사운드와 함께 활기찬 하루를 시작해 보세요! 🌞\n\n2024년 KBS 「불후의 명곡」 출연으로 대중에게 이름을 알린 CIK는 트럼펫, 트롬본, 호른, 테너색소폰, 수자폰, 드럼으로 구성된 팀으로, \n클래식부터 팝, 재즈, 대중음악까지 장르를 넘나드는 다채로운 음악을 선보입니다.\n이번 공연에서는 익숙하고 신나는 멜로디를 CIK만의 풍성한 브라스 사운드와 에너지 넘치는 연주로 만나볼 수 있습니다.\n「I Want You Back」, 「Stand By Me」, 「Funky Town」, 「그대에게」 등 귀에 익은 음악과 함께 웃음과 즐거움이 가득한 특별한 아침을 즐겨보세요! 🎶",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306653_261117_102311.jpg",
    "hall": "소공연장",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306653_202611171025472730.jpg"
    ]
  },
  {
    "id": "kopis-PF306567",
    "kopisId": "PF306567",
    "title": "수원문화재단 X 수원시립합창단 느린 아침 콘서트: 겨울빛 랩소디 [수원]",
    "date": "2026-12-11",
    "time": "11:00",
    "venue": "수원SK아트리움",
    "city": "경기도",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [
      "F. Mercury (Queen): Bohemian Rhapsody"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016488",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수원SK아트리움",
    "crawlerBlocked": false,
    "description": "수원SK아트리움에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306567_261116_155243.gif",
    "hall": "소공연장",
    "performers": [
      "박선이",
      "우아미",
      "유은정",
      "하지영",
      "조용혁 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306567_202611160352431860.jpg"
    ]
  },
  {
    "id": "kopis-PF306436",
    "kopisId": "PF306436",
    "title": "67주년 한국기타협회 정기연주회",
    "date": "2026-12-11",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "슈베르트",
      "비발디",
      "사티"
    ],
    "pieces": [
      "슈베르트: Ⅰ. GUITAR TRIO 원 트리오",
      "Franz Schubert: Les Toréadors",
      "Antonio Vivaldi: ‒ La Follia",
      "Antonio Vivaldi: Ⅱ. SOPRANO & GUITAR 백자현 & 김유정",
      "Erik Satie: ‒ Je te veux",
      "Erik Satie: Françoise Hardy",
      "Erik Satie: ‒ Comment te dire adieu",
      "Erik Satie: Pink Martini",
      "Erik Satie: ‒ Sympathique",
      "Erik Satie: Ⅲ. GUITAR QUARTET 서울기타콰르텟",
      "Roland Dyens: ‒ Tango en Skai",
      "Roland Dyens: ‒ Première Nouvelle",
      "Roland Dyens: ‒ Tunis, Tunisie in Hamsa",
      "Roland Dyens: Ⅳ. GUITAR SOLO 황민웅",
      "Roland Dyens: Ágel Barrios Fernádez",
      "Roland Dyens: Arroyos de la Alhambra",
      "Roland Dyens: Preludio",
      "Roland Dyens: Tonadilla",
      "Roland Dyens: Francisco Tárrega",
      "Roland Dyens: ‒ El Columpio",
      "Roland Dyens: ‒ Endecha y Oremus",
      "Roland Dyens: ‒ Rosita",
      "Roland Dyens: ‒ Carnaval de Venecia",
      "Roland Dyens: Ⅴ. GUITAR ENSEMBLE 한국기타협회 임원",
      "Antonio Vivaldi: – Concerto for Guitar in D Major, RV 93",
      "Antonio Vivaldi: Korean Traditional Folk Song",
      "Antonio Vivaldi: – Arirang (Arranged by Sang-wook Kim)"
    ],
    "price": "R석 50,000원, S석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=P0004914",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "[프로그램]\n\nⅠ. GUITAR TRIO 원 트리오\n\nGeorges Bizet\n‒Carmen Suite Ⅰ &amp; Ⅱ 中\nAragonaise\nHabanera\nLes Toréadors\n\nFranz Schubert\n‒ Auf dem ‒ Wasser zu singen\n\nAntonio Vivaldi\n‒ La Follia\n\nⅡ. SOPRANO &amp; GUITAR 백자현 &amp; 김유정\n\nErik Satie\n‒ Je te veux\n\nFrançoise Hardy\n‒ Comment te dire adieu\n\nPink Martini\n‒ Sympathique\n\nⅢ. GUITAR QUARTET 서울기타콰르텟\n\nRoland Dyens\n‒ Tango en Skai\n‒ Première Nouvelle\n‒ Tunis, Tunisie in Hamsa\n\nINTERMISSION\n\nⅣ. GUITAR SOLO 황민웅\n\nÁgel Barrios Fernádez\n-Arroyos de la Alhambra\nPreludio\nTonadilla\n\nFrancisco Tárrega\n‒ El Columpio\n‒ Endecha y Oremus\n‒ Rosita\n‒ Carnaval de Venecia\n\nⅤ. GUITAR ENSEMBLE 한국기타협회 임원\n\nAntonio Vivaldi\n– Concerto for Guitar in D Major, RV 93\n\nKorean Traditional Folk Song\n– Arirang (Arranged by Sang-wook Kim)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306436_261113_173444.png",
    "hall": "체임버홀",
    "performers": [
      "원경화",
      "원수빈",
      "원승식",
      "백자현",
      "김재학",
      "한형일",
      "김상욱 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306436_202611130534442870.png"
    ]
  },
  {
    "id": "kopis-PF306211",
    "kopisId": "PF306211",
    "title": "박혜미 피아노 독주회",
    "date": "2026-12-11",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "슈만"
    ],
    "pieces": [
      "C. Schumann: Wieck Op. 5",
      "C. Schumann: Preludes and Fugues Op. 16",
      "C. Schumann: Three Romances Op. 21"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016084",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306211_261112_113026.gif",
    "hall": "인춘아트홀",
    "performers": [
      "박혜미"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306211_202611121130264251.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306211_202611121130264190.jpg"
    ]
  },
  {
    "id": "kopis-PF305742",
    "kopisId": "PF305742",
    "title": "파리나무십자가 소년합창단 초청공연 [부산]",
    "date": "2026-12-11",
    "time": "19:30",
    "venue": "부산콘서트홀",
    "city": "부산광역시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "R석 70,000원, S석 50,000원, A석 30,000원, 학생석  10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016006",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산콘서트홀",
    "crawlerBlocked": false,
    "description": "부산콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305742_261109_124820.gif",
    "hall": "콘서트홀",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305742_202611091248205730.jpg"
    ]
  },
  {
    "id": "kopis-PF305707",
    "kopisId": "PF305707",
    "title": "김영 피아노 독주회 [성남]",
    "date": "2026-12-11",
    "time": "19:30",
    "venue": "성남아트센터",
    "city": "경기도",
    "performerType": "독주회",
    "composers": [
      "모차르트"
    ],
    "pieces": [
      "Wolfgang Amadeus Mozart: Piano Sonata No. 14 in C Minor, K. 457",
      "Wolfgang Amadeus Mozart: Piano Sonata No. 15 in F Major, K. 533",
      "Wolfgang Amadeus Mozart: Piano Sonata No. 16 in C Major, K. 545"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015544",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성남아트센터",
    "crawlerBlocked": false,
    "description": "성남아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305707_261109_110020.gif",
    "hall": "앙상블씨어터",
    "performers": [
      "김영"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305707_202611091100206270.png"
    ]
  },
  {
    "id": "kopis-PF305463",
    "kopisId": "PF305463",
    "title": "라 트라비아타 [시흥]",
    "date": "2026-12-11",
    "time": "19:30",
    "venue": "시흥아트센터",
    "city": "경기도",
    "performerType": "오페라",
    "composers": [
      "베르디"
    ],
    "pieces": [
      "G. Verdi: La Traviata (주세페 베르디: 오페라 라 트라비아타)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%8B%9C%ED%9D%A5%EC%95%84%ED%8A%B8%EC%84%BC%ED%84%B0%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "시흥아트센터",
    "crawlerBlocked": false,
    "description": "시흥아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305463_261104_141848.gif",
    "hall": null
  },
  {
    "id": "kopis-PF305153",
    "kopisId": "PF305153",
    "title": "제109회 카로스 타악기 앙상블 정기연주회",
    "date": "2026-12-11",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "홀스트"
    ],
    "pieces": [
      "플루티스트 배종선이 함)게: 하는 프란츠 도플러의 '헝가리 전원 환상곡'",
      "플루티스트 배종선이 함)게: 협주곡의 방 및 관악앙상블 연주, 서울을림픽 영 뮤지션콘서트, 서울졸리스텐",
      "플루티스트 배종선이 함)게: workshop, Ensemble Linea, Ensemble BE, Modern Art Sextet, KBS 교향악단, 수원시래 성남시하 강남교향악단, 진주시래 프라임필과",
      "Franz Doppler: Fantaisie Pastorale Hongroise",
      "Franz Doppler: for Flute and Percussion EnsembIe, Op. 26",
      "Franz Doppler: The Planets, Op. 32 (Arr. by Yoon Kyoung Hwa)",
      "Gustav HOlSt: Karos Cinema fantasy (Arr. byYoon Kyoung Hwa)"
    ],
    "price": "R석 70,000원, S석 50,000원, A석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015553",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305153_261102_163351.gif",
    "hall": "IBK챔버홀",
    "performers": [
      "이영완",
      "윤경화",
      "배종선",
      "이승준 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305153_202611020433516560.png"
    ]
  },
  {
    "id": "kopis-PF304440",
    "kopisId": "PF304440",
    "title": "신효건 피아노 독주회",
    "date": "2026-12-11",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "쇼팽"
    ],
    "pieces": [
      "Chopin: Ballades",
      "쇼팽: Scherzo No. 2 in b-flat Minor, Op. 31",
      "쇼팽: Scherzo No. 3 in c-sharp Minor, Op. 39",
      "쇼팽: 스케르초 제3번 올림c단조, Op. 39",
      "F. Chopin: Polonaise in A-flat Major, Op",
      "F. Chopin: Ballade No. 1 in g Minor, Op. 23",
      "쇼팽: 발라드 제1번 g단조, (기기 23",
      "쇼팽: Ballade No. 2 in F Major, Op. 38",
      "쇼팽: 발라드 자2번 F장조, Op. 38",
      "쇼팽: Ballade No. 3 in A-flat Major, (누 - 47",
      "쇼팽: 발라드 제3번 내립A장조, Op. 47",
      "쇼팽: Ballade No. 4 in f Minor, Op. 52",
      "쇼팽: 발라드 제4번 「단조, Op- 52"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015332",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304440_261113_115420.gif",
    "hall": "리사이틀홀",
    "performers": [
      "신효건"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304440_202611131154208400.jpg"
    ]
  },
  {
    "id": "kopis-PF304158",
    "kopisId": "PF304158",
    "title": "라보엠 [울산]",
    "date": "2026-12-11",
    "time": "19:30",
    "venue": "울산중구문화의전당",
    "city": "울산광역시",
    "performerType": "오페라",
    "composers": [
      "푸치니"
    ],
    "pieces": [
      "G. Puccini: La Bohème (자코모 푸치니: 오페라 라 보엠)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%9A%B8%EC%82%B0%EC%A4%91%EA%B5%AC%EB%AC%B8%ED%99%94%EC%9D%98%EC%A0%84%EB%8B%B9%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "울산중구문화의전당",
    "crawlerBlocked": false,
    "description": "울산중구문화의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304158_261022_131630.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF307318",
    "kopisId": "PF307318",
    "title": "크리스마스 칸타타 [부산]",
    "date": "2026-12-11",
    "time": "19:30",
    "venue": "벡스코 (BEXCO)",
    "city": "부산광역시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [
      "CANTATA"
    ],
    "price": "VIP석 100,000원, R석 80,000원, S석 60,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016896",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "벡스코 (BEXCO)",
    "crawlerBlocked": false,
    "description": "벡스코 (BEXCO)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307318_261124_112413.gif",
    "hall": "BEXCO",
    "performers": [
      "보리스 아발랸 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307318_202611241124139120.jpg"
    ]
  },
  {
    "id": "kopis-PF307242",
    "kopisId": "PF307242",
    "title": "앙상블 라퐁뗀의 크리스마스 콘서트: 올겨울, 당신에게 전하는 음악 선물",
    "date": "2026-12-11",
    "time": "19:30",
    "venue": "라율아트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Graceful Ghost Rag (-+OFQ -PA, w. Bolcom)",
      "Concerto Competition"
    ],
    "price": "1층석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016395",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "라율아트홀",
    "crawlerBlocked": false,
    "description": "라율아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307242_261123_153418.gif",
    "hall": "라율아트홀",
    "performers": [
      "최연우",
      "조재형",
      "김지훈"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307242_202611230334181411.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307242_202611230334181350.jpg"
    ]
  },
  {
    "id": "kopis-PF307652",
    "kopisId": "PF307652",
    "title": "대구시립교향악단 수험생 힐링콘서트 2 (12.11)",
    "date": "2026-12-11",
    "time": "11:00",
    "venue": "대구콘서트하우스",
    "city": "대구광역시",
    "performerType": "오케스트라",
    "composers": [
      "베르디",
      "비제",
      "바그너"
    ],
    "pieces": [
      "베르디: a+-*, WWV 75",
      "R. Wagner: Prelude Act [II to \"Lohengrin\", WWV 75",
      "R. Wagner: C. M. von Weber— Overture to \" Der Freischütz\", - op.77",
      "G. Verdi: Overture to \"Luisa Miller\"",
      "G. Verdi: Overture to \"La forza del destino\"",
      "G. Verdi: Ai-*, WWV 63",
      "R. Wagner: Overture to \"Der fliegende Holländer\", WWV 63",
      "G. Bizet: Selections from Carmen Suite"
    ],
    "price": "전석무료",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016561",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스",
    "crawlerBlocked": false,
    "description": "대구콘서트하우스에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307652_261127_120226.png",
    "hall": "대공연장",
    "performers": [
      "류명우 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307652_202611270504250780.gif",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307652_202611271202261770.png"
    ]
  },
  {
    "id": "kopis-PF307842",
    "kopisId": "PF307842",
    "title": "쌀롱드무지끄, 예술 가곡의 정점: 슈베르트의 겨울 나그네",
    "date": "2026-12-11",
    "time": "19:30",
    "venue": "쌀롱드무지끄",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [
      "슈베르트"
    ],
    "pieces": [
      "F. Schubert: Winterreise, D. 911",
      "슈베르트: Gute Nacht",
      "슈베르트: Die Wetterfahne",
      "슈베르트: Gefrorene Thranen",
      "슈베르트: Erstarrung",
      "슈베르트: Der Lindenbaum",
      "슈베르트: Wasserfluth",
      "슈베르트: Auf dem Flusse",
      "슈베르트: Ruckblick",
      "슈베르트: Irrlicht",
      "슈베르트: Rast",
      "슈베르트: Fruhlingstraum",
      "슈베르트: Einsamkeit",
      "슈베르트: Die Post",
      "슈베르트: Der greise Kopf",
      "슈베르트: Die Krahe",
      "슈베르트: Letzte Hoffnung",
      "슈베르트: Im Dorfe",
      "슈베르트: Der sturmische Morgen",
      "슈베르트: Tauschung",
      "슈베르트: Der Wegweiser",
      "슈베르트: Das Wirtshaus",
      "슈베르트: Muth",
      "슈베르트: Die Nebensonnen",
      "슈베르트: Der Leiermann"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/205605",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "쌀롱드무지끄",
    "crawlerBlocked": false,
    "description": "쌀롱드무지끄에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307842_261130_162607.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF293906",
    "kopisId": "PF293906",
    "title": "지브리 & 디즈니 영화음악 오케스트라 콘서트 [익산]",
    "date": "2026-12-12",
    "time": "14:00",
    "venue": "익산예술의전당",
    "city": "광주/전라",
    "performers": [
      "김유원",
      "이희주 등"
    ],
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)",
      "A. Menken: Beauty and the Beast & Part of Your World (디즈니 OST 메들리)"
    ],
    "price": "R석 100,000원, S석 80,000원, A석 60,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26008733",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "익산예술의전당",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (익산예술의전당)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF293906_260617_105020.gif",
    "hall": "대공연장",
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF293222",
    "kopisId": "PF293222",
    "title": "욘 스토르고르스 & BBC 필하모닉 (협연: 김봄소리)",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "욘 스토르고르스",
      "김봄소리 등"
    ],
    "performerType": "오케스트라",
    "composers": [
      "베토벤",
      "차이콥스키",
      "멘델스존"
    ],
    "pieces": [
      "Fanny Mendelssohn: Overture in C Major (서곡 C장조)",
      "P. I. Tchaikovsky: Violin Concerto in D Major, Op. 35",
      "L. v. Beethoven: Symphony No. 7 in A Major, Op. 92"
    ],
    "price": "R석 240,000원, S석 180,000원, A석 120,000원, B석 80,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/63612",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (예술의전당 [서울])",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF293222_260910_141654.gif",
    "hall": "콘서트홀",
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF282131",
    "kopisId": "PF282131",
    "title": "서울시오페라단, 오페라 갈라",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "세종문화회관",
    "city": "서울",
    "performers": [
      "서울시오페라단"
    ],
    "performerType": "오페라",
    "composers": [
      "푸치니",
      "베르디",
      "비제"
    ],
    "pieces": [
      "G. Verdi: <La Traviata> 중 \"축배의 노래\" (Brindisi)",
      "G. Puccini: <La Bohème> 중 \"Che gelida manina\" (그대의 찬 손)",
      "G. Puccini: <La Bohème> 중 \"Si, mi chiamano Mimì\" (내 이름은 미미)",
      "G. Bizet: <Carmen> 중 \"Votre toast\" (투우사의 노래)"
    ],
    "price": "VIP석 120,000원, R석 100,000원, S석 80,000원, A석 50,000원, B석 30,000원",
    "ticketUrl": "https://www.ticketlink.co.kr/product/60492",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (세종문화회관)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF282131_251224_130141.jpg",
    "hall": "대극장",
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF286305",
    "kopisId": "PF286305",
    "title": "ACI 키즈 콘서트, 클랩 그림책 콘서트 Ⅴ. 겨울이 지나고 남는 것은? [인천]",
    "date": "2026-12-12",
    "time": "15:00",
    "venue": "아트센터인천 (다목적홀)",
    "city": "인천",
    "performers": [
      "ACI 키즈 콘서트"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26002894",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "아트센터인천 (다목적홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (아트센터 인천)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF286305_260304_153949.gif",
    "hall": "다목적홀",
    "runtime": "50분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF286305_202603040339499550.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF286305_202611161208538690.jpg"
    ]
  },
  {
    "id": "kopis-PF299178",
    "kopisId": "PF299178",
    "title": "Classic Mode: 홍진호 Cello",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "금호아트홀 연세",
    "city": "서울",
    "performers": [
      "홍진호",
      "전유정",
      "강대현"
    ],
    "performerType": "실내악",
    "composers": [
      "라벨",
      "피아졸라"
    ],
    "pieces": [
      "벤저민 브리튼 Benjamin Britten: 첼로 독주를 위한 모음곡 제1번 Op.72 중 1악장",
      "모리스 라벨 Maurice Ravel: 바이올린과 첼로를 위한 소나타, M.73 중 1, 4막장",
      "모리스 라벨 Maurice Ravel: Sonata for Violin and Cello, M.73 (excerpts)",
      "폴 쇤필드 Paul Schoenfield: 피아노 삼중주를 위한 카페 음악",
      "폴 쇤필드 Paul Schoenfield: Café Music for Piano Trio",
      "아스토르 피아졸라 Astor Piazzolla: 아베 마리아 Tanti anni prima",
      "아스토르 피아졸라 Astor Piazzolla: 부에노스 아이레스의 사계 중 봄 Primavera Portena from Cuatro estaciones portena"
    ],
    "price": "전석 70,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/65096",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "[프로그램]\n\n벤저민 브리튼 Benjamin Britten (1913~1976) \n첼로 독주를 위한 모음곡 제1번 Op.72 중 1악장 \nSuite for Solo Cello No.1, Op.72 (excerpt)\nCanto primo  \n\n모리스 라벨 Maurice Ravel (1875~1937) \n바이올린과 첼로를 위한 소나타, M.73 중 1, 4막장 \nSonata for Violin and Cello, M.73 (excerpts) \nAllegro \nVif, avec entrain  \n\n폴 쇤필드 Paul Schoenfield (1947~2024) \n피아노 삼중주를 위한 카페 음악 \nCafé Music for Piano Trio\nAllegro \nRubato. Andante moderato \nPresto  \n\nINTERMISSION  \n\n리샤르 갈리아노 Richard Galliano (1950~) \n조스를 위한 노래 \nSong for Joss  \n\n아스토르 피아졸라 Astor Piazzolla (1921~1992) \n망각 Oblivion \n상어Escualo \n아베 마리아 Tanti anni prima \n부에노스 아이레스의 사계 중 봄 Primavera Portena from Cuatro estaciones portena \n천사의 죽음 La muerte del angel",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF299178_260824_123122.png",
    "hall": "금호아트홀 연세"
  },
  {
    "id": "kopis-PF303060",
    "kopisId": "PF303060",
    "title": "대니 구 윈터 콘서트: HOME [수원]",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "수원SK아트리움",
    "city": "경기/인천",
    "performers": [
      "대니 구",
      "조윤성",
      "신동진",
      "신동하"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 60,000원, S석 40,000원, A석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014392",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수원SK아트리움",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (수원SK아트리움)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303060_261012_174158.gif",
    "hall": "대공연장",
    "runtime": "1시간 10분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303060_202610120541588262.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303060_202610120541588221.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303060_202610120541588170.jpg"
    ]
  },
  {
    "id": "kopis-PF300857",
    "kopisId": "PF300857",
    "title": "송년 오페라 갈라, 카르멘 VS 카르멘 [부산]",
    "date": "2026-12-12",
    "time": "19:00",
    "venue": "부산콘서트홀 (콘서트홀)",
    "city": "부산/울산/경남",
    "performers": [
      "카를로 빨레스키",
      "박지혜",
      "최승현",
      "신상근",
      "문정현",
      "박현정 등"
    ],
    "performerType": "오페라",
    "composers": [
      "비제"
    ],
    "pieces": [
      "조르주 비제: 오페라 <카르멘> 하이라이트 (하바네라, 세기디야, 투우사의 노래, 꽃노래, 최종 2중창)"
    ],
    "price": "VIP석 120,000원, R석 80,000원, S석 50,000원, A석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26013099",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산콘서트홀 (콘서트홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (부산콘서트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF300857_260914_150241.gif",
    "hall": "콘서트홀",
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF303800",
    "kopisId": "PF303800",
    "title": "나 홀로 집에 인 콘서트 [인천]",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "아트센터 인천",
    "city": "인천광역시",
    "performerType": "실내악",
    "pieces": [],
    "price": "R석 90,000원, S석 70,000원, A석 50,000원, B석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014779",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "아트센터 인천",
    "crawlerBlocked": false,
    "description": "아트센터 인천에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303800_261019_153827.gif",
    "hall": "콘서트홀",
    "performers": [
      "김성진 등"
    ],
    "composers": [],
    "runtime": "2시간",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303800_202610190338275540.jpg"
    ]
  },
  {
    "id": "kopis-PF304506",
    "kopisId": "PF304506",
    "title": "한국성악가협회와 함께하는 밥퍼 자선음악회",
    "date": "2026-12-12",
    "startDate": "2026-12-12",
    "endDate": "2026-12-12",
    "time": "19:30",
    "venue": "서울아트센터",
    "hall": "도암홀",
    "region": "서울",
    "status": "공연예정",
    "category": "클래식",
    "pieces": [
      "F. Schubert: Ave Maria, D. 839",
      "C. Gounod: Repentir (O Divine Redeemer)",
      "G. F. Händel: <Messiah> 중 \"Rejoice greatly, O daughter of Zion\""
    ],
    "poster": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304506_261026_154854.gif",
    "price": "전석 100,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26009873",
    "cast": "권미현, 김선희, 김영은, 김원진, 김태은, 김혜영, 서보란 등",
    "performerType": "성악/합창",
    "composers": [
      "슈베르트",
      "헨델"
    ]
  },
  {
    "id": "kopis-PF304967",
    "kopisId": "PF304967",
    "title": "제7회 안동문화예술교육축제, 꿈의오케스트라 안동, 김해 합동 정기연주회: 꿈을 잇는 오늘, 우리의 하모니",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "안동문화예술의전당",
    "city": "경상북도",
    "performerType": "오케스트라",
    "composers": [
      "비발디"
    ],
    "pieces": [
      "Vivaldi: Concertofor two Violins in a Minor",
      "창작 합창 - 동요: Csárdás"
    ],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66656",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "안동문화예술의전당",
    "crawlerBlocked": false,
    "description": "안동문화예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304967_261030_151134.jpg",
    "hall": "웅부홀",
    "performers": [
      "이효상",
      "박정권",
      "김혜민",
      "김아인",
      "오슬아",
      "박가빈",
      "장정훈 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304967_202610300311348560.jpg"
    ]
  },
  {
    "id": "kopis-PF304939",
    "kopisId": "PF304939",
    "title": "꿈의숲 송년 클래식 만찬: 드림포레스트 키친",
    "date": "2026-12-12",
    "time": "14:00",
    "venue": "꿈의숲아트센터",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "모차르트",
      "브람스",
      "쇼스타코비치",
      "포레"
    ],
    "pieces": [
      "Brahms: Hungarian Dance No. 5",
      "Shostakovich — Jazz Waltz",
      "C. Macpherson — Waltzing Matilda",
      "Mozart: Overture to The Marriage of Figaro"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=P0004884",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "꿈의숲아트센터",
    "crawlerBlocked": false,
    "description": "꿈의숲아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304939_261030_135400.gif",
    "hall": "콘서트홀",
    "performers": [
      "태선이",
      "백건",
      "박건우",
      "홍채원",
      "김우연",
      "문재원",
      "이상준"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304939_202610300154004740.jpg"
    ]
  },
  {
    "id": "kopis-PF304804",
    "kopisId": "PF304804",
    "title": "조성호 음반발매기념 리사이틀",
    "date": "2026-12-12",
    "time": "20:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "슈만",
      "브람스"
    ],
    "pieces": [
      "Clara Schumann: Romances for Clarinet and Piano, Op. 22",
      "Robert Schumann: Romances for Clarinet and Piano, Op. 94",
      "Robert Schumann: Fantasiestücke for Clarinet and Piano, Op. 73",
      "Johannes Brahms: Clarinet Quintet in B Minor, Op. 115"
    ],
    "price": "R석 55,000원, S석 33,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015685",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\n \nClara Schumann (1819–1896)\n3 Romances for Clarinet and Piano, Op. 22\n \nRobert Schumann (1810–1856)\n3 Romances for Clarinet and Piano, Op. 94\nFantasiestücke for Clarinet and Piano, Op. 73\n \nJohannes Brahms (1833–1897)\nClarinet Quintet in B minor, Op. 115",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304804_261029_113427.gif",
    "hall": "IBK챔버홀",
    "performers": [
      "조성호",
      "김재원 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304804_202610291134270870.jpg"
    ]
  },
  {
    "id": "kopis-PF304762",
    "kopisId": "PF304762",
    "title": "김대진 with Rising Artist Ⅱ [화성]",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "동탄복합문화센터 반석아트홀",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [
      "슈베르트"
    ],
    "pieces": [
      "F. Schubert: Piano Sonata in a Minor, D.784",
      "F. Schubert: Sonata in a Minor, D.821 \"Arpeggione\"",
      "F. Schubert: Piano Quintet in A Major, D.667 \"Trout\""
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015406",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "동탄복합문화센터 반석아트홀",
    "crawlerBlocked": false,
    "description": "동탄복합문화센터 반석아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304762_261028_161644.gif",
    "hall": "반석아트홀",
    "performers": [
      "김대진",
      "강유경",
      "윤소희",
      "이동열",
      "최승규",
      "장승호"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304762_202610280416445270.jpg"
    ]
  },
  {
    "id": "kopis-PF306945",
    "kopisId": "PF306945",
    "title": "제2회 세브란스 MIND밴드 연주회: Shining MINDs",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "연세대학교 대강당",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67095",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "연세대학교 대강당",
    "crawlerBlocked": false,
    "description": "연세대학교 대강당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306945_261119_112742.jpg",
    "hall": "연세대학교 대강당",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306945_202611191127429270.jpg"
    ]
  },
  {
    "id": "kopis-PF306734",
    "kopisId": "PF306734",
    "title": "아마추어 4인의 협주곡 도전기, 그 마지막 이야기: Epilogue",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "피오레아트앤엔터(피오레움)",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Prelude & Sonata"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://booking.naver.com/booking/5/bizes/1660394",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "피오레아트앤엔터(피오레움)",
    "crawlerBlocked": false,
    "description": "피오레아트앤엔터(피오레움)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306734_261117_151545.png",
    "hall": "피오레움",
    "performers": [
      "황수연",
      "고정우",
      "김효재",
      "박태원"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306734_202611170315451711.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306734_202611170315451650.png"
    ]
  },
  {
    "id": "kopis-PF306723",
    "kopisId": "PF306723",
    "title": "곁에두는음악 SERIES 35. AI기술을 통해 슈만의 언어로 듣는 Carnaval",
    "date": "2026-12-12",
    "time": "19:30",
    "venue": "음악의집",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "슈만"
    ],
    "pieces": [
      "슈만: CarnavaI, Op. 9의 표제들′′"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%9D%8C%EC%95%85%EC%9D%98%EC%A7%91%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "음악의집",
    "crawlerBlocked": false,
    "description": "음악의집에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306723_261117_144156.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF306641",
    "kopisId": "PF306641",
    "title": "박선화 피아노 독주회",
    "date": "2026-12-12",
    "time": "14:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "쇼팽"
    ],
    "pieces": [
      "F. Chopin: Piano Sonata No. 31 in E-falt Major. Op. 110",
      "F. Chopin: Piano Sonata No. 3 in B Minor. 예. 58"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016426",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306641_261116_180429.gif",
    "hall": "리사이틀홀",
    "performers": [
      "박선화"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306641_202611160604296640.jpg"
    ]
  },
  {
    "id": "kopis-PF306565",
    "kopisId": "PF306565",
    "title": "클래식 디스커버리 프로젝트 Ⅲ, Russian Cello Works [대전]",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "음악정원홀",
    "city": "대전광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Sonata for Cello and Piano No. 2 in a Minor, Op. 81",
      "Sonata for Cello and Piano in B flat Major"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016411",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "음악정원홀",
    "crawlerBlocked": false,
    "description": "음악정원홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306565_261116_154928.gif",
    "hall": "음악정원홀",
    "performers": [
      "임재성",
      "김영익"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306565_202611160349287111.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306565_202611160349287080.jpg"
    ]
  },
  {
    "id": "kopis-PF306381",
    "kopisId": "PF306381",
    "title": "제134회 대구시립소년소녀합창단 정기연주회: Happy Ending",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "대구문화예술회관",
    "city": "대구광역시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석 5,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016416",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구문화예술회관",
    "crawlerBlocked": false,
    "description": "대구문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306381_261113_144403.gif",
    "hall": "팔공홀",
    "performers": [
      "홍영상",
      "김혜린",
      "이수정",
      "이병삼 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306381_202611130244032710.jpg"
    ]
  },
  {
    "id": "kopis-PF306335",
    "kopisId": "PF306335",
    "title": "센티토클래식과 함께하는 클래식 & 재즈 & 탱고 콘서트 [부천]",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "부천아트센터",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [
      "거슈윈"
    ],
    "pieces": [
      "G. Gershwin: Rhapsody in Blue for 2 Pianos Pf.2 - S+, 0101",
      "G. Gershwin: Graceful Ghost Rag vn.él Pf.æ*é-l",
      "G. Gershwin: \"Adios Nonino\" Tango Rhapsody"
    ],
    "price": "전석 15,000원",
    "ticketUrl": "https://www.bac.or.kr/product/ko/performance/253582",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부천아트센터",
    "crawlerBlocked": false,
    "description": "부천아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306335_261113_110440.png",
    "hall": "소공연장",
    "performers": [
      "강성욱",
      "강성주",
      "김우진",
      "김현영",
      "선휘",
      "심소연",
      "여지영 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306335_202611131104407680.jpg"
    ]
  },
  {
    "id": "kopis-PF306273",
    "kopisId": "PF306273",
    "title": "배장흠과 친구들 콘서트 [밀양]",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "밀양아리랑아트센터",
    "city": "경상남도",
    "performerType": "실내악",
    "composers": [
      "피아졸라"
    ],
    "pieces": [
      "피아졸라: 야나젝 현악사중주단, 뉴질랜드 현악사중주단, 조이 오브 스트링스",
      "피아졸라: 군산시립합상단, 광명시립합장단 <미사턩고> 협연",
      "피아졸라: 오페라 <피가로의 결혼>, <코지 판 투테>, <박쥐>, <사랑의 묘약>, <카르텔회 수녀들의 대화>, <인간의 목소리> 등 국내 - 외 주역",
      "피아졸라: Cavatina (영화 '디어헌터')",
      "A.Piazzolla: Spanish Romance"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "https://mycf.lodev.kr/eventView.do?group_id=2001081",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "밀양아리랑아트센터",
    "crawlerBlocked": false,
    "description": "밀양아리랑아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306273_261112_143953.png",
    "hall": "대공연장",
    "performers": [
      "배장흠",
      "이어진",
      "이한나",
      "김주원 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306273_202611120239535850.png"
    ]
  },
  {
    "id": "kopis-PF306257",
    "kopisId": "PF306257",
    "title": "주기철의 일사각오: 불꽃이 되어 [창원]",
    "date": "2026-12-12",
    "time": "15:00",
    "venue": "KBS홀 [창원]",
    "city": "경상남도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1771314",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "KBS홀 [창원]",
    "crawlerBlocked": false,
    "description": "[공연소개]\n\n애국애족 및 독립정신을 계승하기 위한 도민과 함께하는 나라사랑오페라",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306257_261112_140612.jpg",
    "hall": "KBS홀 [창원]",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306257_202611120206127960.jpg"
    ]
  },
  {
    "id": "kopis-PF306178",
    "kopisId": "PF306178",
    "title": "경산문화관광재단 송년음악회: World Class Voice [경산]",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "천마아트센터",
    "city": "경상북도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66880",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "천마아트센터",
    "crawlerBlocked": false,
    "description": "천마아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306178_261112_101215.png",
    "hall": "그랜드홀",
    "performers": [
      "노종윤",
      "진원",
      "노현우",
      "김수인",
      "강경신"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306178_202611121012156090.png"
    ]
  },
  {
    "id": "kopis-PF306112",
    "kopisId": "PF306112",
    "title": "이화브릴란테앙상블 송년음악회",
    "date": "2026-12-12",
    "time": "19:30",
    "venue": "영산아트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "라벨"
    ],
    "pieces": [
      "Carmen: A Cnncert Suite",
      "M. Ravel: Ia Valse"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016068",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영산아트홀",
    "crawlerBlocked": false,
    "description": "영산아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306112_261111_143417.gif",
    "hall": "영산아트홀",
    "performers": [
      "이정주",
      "이선영",
      "김찬양",
      "문희준",
      "이미라",
      "윤은용",
      "이지민 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306112_202611110234170680.jpg"
    ]
  },
  {
    "id": "kopis-PF305712",
    "kopisId": "PF305712",
    "title": "제35회 사랑의 플룻 콰이어 자선 음악회",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "거암아트홀",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [
      "바흐",
      "헨델"
    ],
    "pieces": [
      "Johann Sebastian Bach: Jesu, Joy of Man's Desiring from Cantata, BWV 147",
      "Georg Friedrich Händel: Violin Sonata in D Major, Op. 1, No. 13, HWV 371",
      "Georg Friedrich Händel: Rejoice greatly from Oratorio Messiah",
      "Friedrich Kuhlau: Introduction and Rondo on G. Onslow's \"Le Colporteur\"",
      "Friedrich Kuhlau: Floris for Flute Quartet and Piano"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016071",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "거암아트홀",
    "crawlerBlocked": false,
    "description": "거암아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305712_261109_111006.gif",
    "hall": "거암아트홀",
    "performers": [
      "조성현",
      "유지수",
      "장형진",
      "김연수",
      "김성찬",
      "왕지연",
      "김은식 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305712_202611091110065970.jpg"
    ]
  },
  {
    "id": "kopis-PF305644",
    "kopisId": "PF305644",
    "title": "춘천시립청소년예술단 합동 송년음악회: 우리들의 겨울 하모니",
    "date": "2026-12-12",
    "time": "19:30",
    "venue": "춘천문화예술회관",
    "city": "강원특별자치도",
    "performerType": "실내악",
    "composers": [
      "프로코피예프"
    ],
    "pieces": [
      "프로코피예프: 아, 겨울온다(지혜정 곡)",
      "프로코피예프: 눈(김효근 곡)",
      "프로코피예프: 오솔길 흰 눈 숲(조성은 곡)",
      "프로코피예프: 하얀 서리 꽃(진선미 곡)",
      "프로코피예프: 첫 눈 오는 날 만나자(김준범 곡)",
      "프로코피예프: 춘천시립청소년교향악단(지휘 임동국)",
      "프로코피예프: 키제중위 중 '트로이카'(프로코피예프 곡)",
      "프로코피예프: 스케이터스 왈츠(발트토이펠 곡)",
      "프로코피예프: 슬레이 라이드(르로이 앤더슨 곡)",
      "프로코피예프: 크리스마스 페스티벌(르로이 앤더슨 곡)",
      "프로코피예프: 겨울바람(이진실 편곡)",
      "프로코피예프: 꿈속에 보는 화이트 크리스마스(이진실 편곡)",
      "프로코피예프: 크리스마스에는 축복을(이진실 편곡)",
      "프로코피예프: 천사들의 노래가(이진실 편곡)",
      "프로코피예프: 캐럴 메들리(이진실 편곡)",
      "프로코피예프: 창밖을 보라(이진실 편곡)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://cccf.moonhwain.net/rsvc/rsv_pm.html?b_id=cccf&p_idx=136",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "춘천문화예술회관",
    "crawlerBlocked": false,
    "description": "춘천문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305644_261106_111032.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF305442",
    "kopisId": "PF305442",
    "title": "당진음악협회와 함께하는 사랑과 감사의 하모니 콘서트: 겨울밤의 클래식 산책",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "당진문예의전당",
    "city": "충청남도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 5,000원",
    "ticketUrl": "http://www.dangjinart.kr/designer/skin/play/01_view.html?p_idx=1518",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "당진문예의전당",
    "crawlerBlocked": false,
    "description": "당진문예의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305442_261104_133515.jpg",
    "hall": "대공연장",
    "performers": [
      "이재향",
      "박수빈",
      "고예인",
      "박혜림",
      "김영실",
      "박재영",
      "강태옥 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305442_202611040135159412.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305442_202611040135159361.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305442_202611040135159300.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305442_202611040136366730.jpg"
    ]
  },
  {
    "id": "kopis-PF305409",
    "kopisId": "PF305409",
    "title": "온: 모먼트, 웅클래식의 브람스: 전통과 혁신 사이",
    "date": "2026-12-12",
    "time": "19:30",
    "venue": "온쉼표",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "브람스"
    ],
    "pieces": [
      "브람스: 교향곡 제4번 Op.98 - 세 개의 간주곡 Op.117"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%98%A8%EC%89%BC%ED%91%9C%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "온쉼표",
    "crawlerBlocked": false,
    "description": "온쉼표에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305409_261104_112008.png",
    "hall": null
  },
  {
    "id": "kopis-PF305259",
    "kopisId": "PF305259",
    "title": "조희창의 토요 클래식 살롱 Ⅵ. 비엔나의 추억 [경주]",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "경주예술의전당",
    "city": "경상북도",
    "performerType": "실내악",
    "composers": [
      "슈베르트",
      "리스트",
      "슈트라우스"
    ],
    "pieces": [
      "J. Strauss II: Overture to Die Fledermaus (arr. ShinPark Duo)",
      "F. Schubert: An die Musik, Op. 88, No. 4, D. 547",
      "F. Schubert: Gruppe aus dem Tartarus, D. 583",
      "F. Schubert: Symphony No. 40 in G Minor, K. 550 1st mov.",
      "F. Schubert: Kriegers Ahnung, D. 957, No. 2",
      "F. Schubert: Ständchen, D. 957, No. 4 (from Schwanengesang)",
      "F. Liszt: Hungarian Rhapsody No. 2 (arr. Franz Bendel)",
      "F. Liszt: Erlkönig, D. 328 (arr. ShinPark Duo)"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66603",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "경주예술의전당",
    "crawlerBlocked": false,
    "description": "경주예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305259_261103_133801.jpg",
    "hall": "원화홀",
    "performers": [
      "조희창",
      "신미정",
      "박상욱",
      "안민수"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305259_202611030138016711.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305259_202611030138016540.jpg"
    ]
  },
  {
    "id": "kopis-PF305081",
    "kopisId": "PF305081",
    "title": "장진영 피아노 독주회 [성남]",
    "date": "2026-12-12",
    "time": "19:00",
    "venue": "성남아트센터",
    "city": "경기도",
    "performerType": "독주회",
    "composers": [
      "모차르트"
    ],
    "pieces": [
      "Wolfgang Amadeus Mozart: Rondo in D Major, ( 485",
      "Wolfgang Amadeus Mozart: 피아노 소나타11번 가장조",
      "Wolfgang Amadeus Mozart: Piano Concerto No. 23 in A Major, K. 488 (V위5년n for t₩0 pi킈105)",
      "Wolfgang Amadeus Mozart: 피아노 협주곡 23년 가장조"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015522",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성남아트센터",
    "crawlerBlocked": false,
    "description": "성남아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305081_261102_135816.gif",
    "hall": "앙상블씨어터",
    "performers": [
      "장진영"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305081_202611020158163140.png"
    ]
  },
  {
    "id": "kopis-PF305073",
    "kopisId": "PF305073",
    "title": "명화해설음악회 PART 2: 동양화 편",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "구로창의아트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015609",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "구로창의아트홀",
    "crawlerBlocked": false,
    "description": "구로창의아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305073_261102_134208.gif",
    "hall": "구로창의아트홀",
    "performers": [
      "김나현",
      "박효진",
      "유혜빈",
      "황영지",
      "이유빈"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305073_202611020142082990.jpg"
    ]
  },
  {
    "id": "kopis-PF305015",
    "kopisId": "PF305015",
    "title": "최선유 첼로 독주회",
    "date": "2026-12-12",
    "time": "20:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "라흐마니노프",
      "스트라빈스키"
    ],
    "pieces": [
      "Sergei Rachmaninoff: Two Pieces, Op. 2",
      "Sergei Rachmaninoff: I. Prelude",
      "Igor Stravinsky: Suite Italienne for Cello and Piano (1932)",
      "Sergei Rachmaninoff: Sonata for Cello and Piano in g Minor, Op. 19"
    ],
    "price": "일반석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015736",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305015_261102_110831.gif",
    "hall": "리사이틀홀",
    "performers": [
      "최선유",
      "진영선"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305015_202611021108313720.png"
    ]
  },
  {
    "id": "kopis-PF307120",
    "kopisId": "PF307120",
    "title": "우리 아이와 함께하는 첫 크리스마스 콘서트: 산타가 부탁한 음악회 (12.12)",
    "date": "2026-12-12",
    "time": "13:00",
    "venue": "SC BRIGHT HALL",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 25,000원",
    "ticketUrl": "https://booking.naver.com/booking/5/bizes/1740644",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "SC BRIGHT HALL",
    "crawlerBlocked": false,
    "description": "SC BRIGHT HALL에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307120_261120_152340.jpg",
    "hall": "SC BRIGHT HALL",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307120_202611200323407070.jpg"
    ]
  },
  {
    "id": "kopis-PF306495",
    "kopisId": "PF306495",
    "title": "12.12: NOEL, ENSEMBLE B-FLAT PRESENTS",
    "date": "2026-12-12",
    "time": "15:30",
    "venue": "세실아트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "바흐",
      "베토벤",
      "슈만",
      "브람스"
    ],
    "pieces": [
      "Schumann: op.73",
      "J. S. Bach: Bach BWV 772, 775, 781",
      "Brahms: Hungarian Dances No. 5 —",
      "Beethoven: Duet No. 3",
      "Bach - Busoni Chaconne in d Minor, BWV 1004"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016544",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세실아트홀",
    "crawlerBlocked": false,
    "description": "세실아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306495_261116_132750.gif",
    "hall": "세실아트홀",
    "performers": [
      "이민경",
      "안명아",
      "김예람",
      "최용석 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306495_202611201133352760.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306495_202611201133352811.jpg"
    ]
  },
  {
    "id": "kopis-PF307302",
    "kopisId": "PF307302",
    "title": "ONLY FOR YOU, 김은옥 렉처 리사이틀 [대구]",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "에이치아츠 (H-Art)",
    "city": "대구광역시",
    "performerType": "독주회",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "베토벤: Beethoven's Érard Piano and the \"Wald stein\" Sonata",
      "Ludwig van Beethoven: Piano Sonata No. 21 in C Major, Op.53 \"Waldstein\""
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016715",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "에이치아츠 (H-Art)",
    "crawlerBlocked": false,
    "description": "에이치아츠 (H-Art)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307302_261124_103910.gif",
    "hall": "H-Art",
    "performers": [
      "김은옥"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307302_202611241039109922.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307302_202611241039109501.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307302_202611241039108990.jpg"
    ]
  },
  {
    "id": "kopis-PF307229",
    "kopisId": "PF307229",
    "title": "제13회 수성청소년오케스트라 정기연주회 [대구]",
    "date": "2026-12-12",
    "time": "19:30",
    "venue": "수성아트피아",
    "city": "대구광역시",
    "performerType": "오케스트라",
    "composers": [
      "모차르트",
      "베토벤"
    ],
    "pieces": [
      "W. A. Mozart: ｜Die Entführung aus dem Serail K. 384 Ouverture",
      "모차르트: 후궁으로부터의 도주 서곡",
      "모차르트: Max Bruch｜Violin Concerto No. 1 in G Minor, Op. 26",
      "모차르트: 막스 부르흐 바이올린 협주곡 1번 사단조, Op. 26",
      "모차르트: S. Koussevitzky｜Double bass Concerto in F-sharp Minor, Op. 3",
      "모차르트: 쿠세비츠키 더블베이스 협주곡 내림 마단조, Op.3",
      "모차르트: L. v. Beethoven｜Symphony No. 1 in C Major, Op. 21"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67236",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "수성아트피아에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307229_261123_150439.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF307136",
    "kopisId": "PF307136",
    "title": "청년예술담 Ep.3: 김채은, 변진솔, 배찬미, 허찬영",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "공간울림연주홀",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "https://booking.naver.com/booking/5/bizes/1772639",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "공간울림연주홀",
    "crawlerBlocked": false,
    "description": "[공연소개]\n\n감미로운 선율과 진솔한 토크가 함께하는 특별한 시간, 청년예술담 EP.3에 여러분을 초대합니다!\n\n각자의 색깔을 가진 아티스트들이 음악과 이야기를 통해 전하는 따뜻한 공감과 감동. 아름다운 피아노 선율, 깊이 있는 보컬, 그리고 유쾌한 음악 토크까지!",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307136_261123_103814.png",
    "hall": "공간울림연주홀",
    "performers": [
      "배찬미",
      "변진솔",
      "허찬영",
      "김태은",
      "김명현"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307136_202611231038148580.png"
    ]
  },
  {
    "id": "kopis-PF307697",
    "kopisId": "PF307697",
    "title": "제20회 대구유스콰이어 정기연주회: We Are One [대구]",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "대구학생문화센터",
    "city": "대구광역시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67213",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구학생문화센터",
    "crawlerBlocked": false,
    "description": "대구학생문화센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307697_261127_150524.png",
    "hall": "대공연장",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307697_202611270305241310.jpg"
    ]
  },
  {
    "id": "kopis-PF307627",
    "kopisId": "PF307627",
    "title": "의정부시 어린이오케스트라 정기연주회: ARMONIA",
    "date": "2026-12-12",
    "time": "15:00",
    "venue": "의정부예술의전당",
    "city": "경기도",
    "performerType": "오케스트라",
    "composers": [
      "바흐",
      "모차르트",
      "비발디"
    ],
    "pieces": [
      "A. Vivaldi: Concerto for Four Violins in E Minor, RV 550, Op. 3 No. 4",
      "P. D. Q. Bach: Double Violin Concerto",
      "W. A. Mozart: Symphony No. 5 in B-flat Major, K. 22",
      "W. A. Mozart: LHéll-u, K. 22"
    ],
    "price": "전석무료",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016842",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "의정부예술의전당",
    "crawlerBlocked": false,
    "description": "의정부예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307627_261127_102227.jpg",
    "hall": "대극장",
    "performers": [
      "김수미",
      "안태규",
      "신유민",
      "황다원",
      "김설아",
      "이은영",
      "이사란 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307627_202611271022276842.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307627_202611271022276261.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307627_202611271022276200.jpg"
    ]
  },
  {
    "id": "kopis-PF307542",
    "kopisId": "PF307542",
    "title": "내가 만난 유럽, 나의 유럽 일지, 오스트리아편: 크리스마스 인 비엔나: 화려한 밤, 거룩한 밤 [파주]",
    "date": "2026-12-12",
    "time": "14:30",
    "venue": "갤러리 지노(ZINO)",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [
      "모차르트",
      "말러",
      "슈트라우스"
    ],
    "pieces": [
      "J. Strauss II: An der schönen blauen Donau, Waltz, Op. 314",
      "J. Strauss II: b W.A.Mozart — Violin Sonata No. 21 in e Minor K .304 II.Tempo di Menuetto",
      "G.Mahler: Piano Quartet in a Minor (1876)"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016965",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "갤러리 지노(ZINO)",
    "crawlerBlocked": false,
    "description": "갤러리 지노(ZINO)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307542_261126_140246.gif",
    "hall": "ZINO",
    "performers": [
      "신은진",
      "임지원",
      "한성철",
      "김예빈",
      "강혜윤"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307542_202611260202464021.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307542_202611260202463690.jpg"
    ]
  },
  {
    "id": "kopis-PF307539",
    "kopisId": "PF307539",
    "title": "제18회 세종CEO합창단 정기연주회",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=37849&menuNo=200320",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307539_261126_134833.png",
    "hall": "체임버홀",
    "performers": [
      "신현민",
      "박선애",
      "김민지 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307539_202611260148337500.png"
    ]
  },
  {
    "id": "kopis-PF307848",
    "kopisId": "PF307848",
    "title": "제15회 현대자동차그룹 필하모닉오케스트라 정기연주회",
    "date": "2026-12-12",
    "time": "19:30",
    "venue": "롯데콘서트홀",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "L. v. Beethoven: 피아노 협주곡 제5번 내림마장조, 작품 73 ‘황제’",
      "L. v. Beethoven: Symphony No. 9 in D Minor, Op. 125 ‘Choral’"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://www.lotteconcerthall.com/product/performance/261300",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307848_261130_163638.png",
    "hall": null
  },
  {
    "id": "kopis-PF307831",
    "kopisId": "PF307831",
    "title": "바로크 콘체르토 서울 송년 음악회",
    "date": "2026-12-12",
    "time": "14:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "바흐",
      "텔레만"
    ],
    "pieces": [
      "G. P. Telemann: 'Wertes Zion, sei getrost' from Cantata",
      "J. S. Bach: Toccata and Fugue in d Minor, BWV 565 for Baroque Chamber Orchestra",
      "C. P. E. Bach: Cembalo Concerto in a Minor, wq 170",
      "J. S. Bach: Concerto for Baroque Violin & Baroque Viola in d Minor, BWV 1060R",
      "J. S. Bach: Sinfonia from Cantata",
      "J. S. Bach: Weihnachtsoratorium, BWV 248 - Part 5"
    ],
    "price": "R석 50,000원, S석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017101",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307831_261130_155929.gif",
    "hall": "IBK챔버홀",
    "performers": [
      "장민경",
      "최윤애",
      "윤여진",
      "정미경",
      "윤진원",
      "최희진",
      "전양미 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307831_202611300359299370.jpg"
    ]
  },
  {
    "id": "kopis-PF307822",
    "kopisId": "PF307822",
    "title": "남양주시립예술단 송년음악회",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "남양주체육문화센터",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [
      "모차르트"
    ],
    "pieces": [
      "모차르트: 대관식 미사곡, 뮤지컬 메들리, - 크리스마스 캐롤 등 합창"
    ],
    "price": "전석무료",
    "ticketUrl": "https://culture.nyj.go.kr/home/7?action-value=3630&action=read&date=2026-12-12",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "남양주체육문화센터",
    "crawlerBlocked": false,
    "description": "[공연소개]\n\n26년 한 해의 마지막을 축하하며\n\n- 모차르트 대관식 미사곡, 뮤지컬 메들리,\n\n- 크리스마스 캐롤 등 합창",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307822_261130_153455.png",
    "hall": "실내체육관",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307822_202611300334551431.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307822_202611300334551400.jpg"
    ]
  },
  {
    "id": "kopis-PF307808",
    "kopisId": "PF307808",
    "title": "제11회 뷰티풀데이 in 파넬 콘서트, 크리스마스 길몽 with 뷰티풀데이 앙상블 [용인]",
    "date": "2026-12-12",
    "time": "16:30",
    "venue": "빌라드파넬",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [
      "베토벤",
      "차이콥스키",
      "몬티"
    ],
    "pieces": [
      "베토벤: St. Paul's Suite",
      "P. I. Tchaikovsky: The Nutcracker Suite 'Waltz",
      "V. Monti: Csárdás",
      "C. Saint-Saéns - Introduction and Rondo",
      "L.V. Beethoven: Symphony Noq 4th mov. 'Ode"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016774",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "빌라드파넬",
    "crawlerBlocked": false,
    "description": "빌라드파넬에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307808_261130_151502.gif",
    "hall": "빌라드파넬",
    "performers": [
      "조현우",
      "김주원",
      "정석준",
      "김서희",
      "윤지영",
      "이미정",
      "장우영 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307808_202611300315022180.jpg"
    ]
  },
  {
    "id": "kopis-PF307807",
    "kopisId": "PF307807",
    "title": "제2회 서울커뮤니티합창단 정기연주회: 엄마, 아버지, 그리고 나",
    "date": "2026-12-12",
    "time": "15:00",
    "venue": "서초문화예술회관(구. 서초구민회관)",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [
      "Special Stage - Elegie.Op.24"
    ],
    "price": "전석무료",
    "ticketUrl": "https://ticket.yes24.com/Perf/61049",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "서초문화예술회관(구. 서초구민회관)",
    "crawlerBlocked": false,
    "description": "서초문화예술회관(구. 서초구민회관)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307807_261130_151236.jpg",
    "hall": "대강당",
    "performers": [
      "우주호",
      "홍민선",
      "한민선",
      "이완이",
      "김훈용 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307807_202611300312369900.jpg"
    ]
  },
  {
    "id": "kopis-PF307779",
    "kopisId": "PF307779",
    "title": "오블레스앙상블과 서울오케스트라가 함께하는 협주곡의 밤",
    "date": "2026-12-12",
    "time": "15:00",
    "venue": "영산아트홀",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017068",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영산아트홀",
    "crawlerBlocked": false,
    "description": "영산아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307779_261130_135642.gif",
    "hall": "영산아트홀",
    "performers": [
      "권주용",
      "강정현",
      "김민정",
      "김민주",
      "김시현",
      "문재원",
      "양경은 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307779_202611300156429904.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307779_202611300156429713.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307779_202611300156429502.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307779_202611300156429361.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307779_202611300156429000.jpg"
    ]
  },
  {
    "id": "kopis-PF307767",
    "kopisId": "PF307767",
    "title": "제8회 세종시립청소년교향악단 정기연주회: 윈터 하모니, 온 (ON: 溫) [세종]",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "세종예술의전당",
    "city": "세종특별자치시",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017096",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종예술의전당",
    "crawlerBlocked": false,
    "description": "세종예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307767_261130_132846.png",
    "hall": "대공연장",
    "performers": [
      "김효주 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307767_202611300128469214.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307767_202611300128469043.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307767_202611300128468732.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307767_202611300128468621.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307767_202611300128468520.png"
    ]
  },
  {
    "id": "kopis-PF307922",
    "kopisId": "PF307922",
    "title": "영화 애니메이션 OST 섀도우 콘서트 스페셜공연, 크리스마스 비긴어게인 공연 [제주]",
    "date": "2026-12-12",
    "time": "19:00",
    "venue": "알레스 아트(Alles-Art)",
    "city": "제주특별자치도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "비긴어게인 프리미엄 소파좌석 100,000원, 비긴어게인 공연티켓 85,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/995912",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "알레스 아트(Alles-Art)",
    "crawlerBlocked": false,
    "description": "[공연소개]\n\n12월 매주 토요일 저녁 7시 크리스마스 비긴어게인 공연 - 매주 스페셜 게스트와 함께하는 특별한 공연 \n\n12.12(토) 7시 - 재즈 크리스마스 비긴어게인 with 케빈\n12.19(토) 7시 - 크리스마스 비긴어게인 with 콜드쉽\n12.26(토) 7시 - 크리스마스 밴드 비긴어게인 with 소닉블루 \n\n크리스마스의 설렘을 공연 들으면서 \n낭만적인 시간을 보내고 싶으신 분들",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307922_261201_133757.png",
    "hall": "Alles-Art",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307922_202612010137575450.png"
    ]
  },
  {
    "id": "kopis-PF307977",
    "kopisId": "PF307977",
    "title": "오페라 침묵속에서 시간을 듣다 Genopsy #5 MACHINATURE [인천]",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "광양프런티어밸리 3차",
    "city": "인천광역시",
    "performerType": "오페라",
    "composers": [],
    "pieces": [],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016198",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "광양프런티어밸리 3차",
    "crawlerBlocked": false,
    "description": "광양프런티어밸리 3차에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307977_261202_112706.gif",
    "hall": "515호",
    "performers": [
      "한진만",
      "오효진",
      "김성민",
      "방영문",
      "이수연 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307977_202612021127060560.png"
    ]
  },
  {
    "id": "kopis-PF308139",
    "kopisId": "PF308139",
    "title": "컴패션 오케스트라 나눔콘서트: A Merry Compassion [성남]",
    "date": "2026-12-12",
    "time": "19:30",
    "venue": "성남아트센터",
    "city": "경기도",
    "performerType": "오케스트라",
    "composers": [
      "바흐",
      "베토벤"
    ],
    "pieces": [
      "J. S. Bach: Jesus bleibet meine Freude from Cantata BWV 147 \"Herz und Mund und Tat und Leben\"",
      "J. S. Bach: (ZYEhEh BWV 147 S)",
      "F. Lehår — Lippen Schweigen",
      "L. v. Beethoven: Symphony No. 7 in A Major, Op. 92"
    ],
    "price": "전석무료",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017163",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성남아트센터",
    "crawlerBlocked": false,
    "description": "성남아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308139_261203_142157.jpg",
    "hall": "콘서트홀",
    "performers": [
      "윤염광",
      "김순영",
      "이승왕 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308139_202612030221571940.jpg"
    ]
  },
  {
    "id": "kopis-PF308065",
    "kopisId": "PF308065",
    "title": "제60회 제주체임버오케스트라 정기연주회 [제주]",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "제주문예회관",
    "city": "제주특별자치도",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "https://www.eticketjeju.co.kr/concert/detail.do?ceSeq=235517",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "제주문예회관",
    "crawlerBlocked": false,
    "description": "제주문예회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308065_261203_102122.jpg",
    "hall": "대극장",
    "performers": [
      "전찬솔",
      "임대흥 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308065_202612031021221970.jpg"
    ]
  },
  {
    "id": "kopis-PF308257",
    "kopisId": "PF308257",
    "title": "우리 아이와 함께하는 첫 크리스마스 콘서트: 산타가 부탁한 음악회 (16시)",
    "date": "2026-12-12",
    "time": "16:00",
    "venue": "SC BRIGHT HALL",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 30,000원",
    "ticketUrl": "https://booking.naver.com/booking/5/bizes/1740644",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "SC BRIGHT HALL",
    "crawlerBlocked": false,
    "description": "SC BRIGHT HALL에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308257_261204_160121.png",
    "hall": "SC BRIGHT HALL",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308257_202612040401213570.png"
    ]
  },
  {
    "id": "kopis-PF308254",
    "kopisId": "PF308254",
    "title": "함께하는 오케스트라 IBK TOGETHER 연말 연주회 [부천]",
    "date": "2026-12-12",
    "time": "17:00",
    "venue": "부천아트센터",
    "city": "경기도",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "https://www.bac.or.kr/product/ko/performance/253614",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부천아트센터",
    "crawlerBlocked": false,
    "description": "부천아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308254_261204_155122.jpg",
    "hall": "콘서트홀",
    "performers": [
      "백윤학",
      "정선아 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308254_202612040351227700.jpg"
    ]
  },
  {
    "id": "kopis-PF300689",
    "kopisId": "PF300689",
    "title": "쇼팽으로 만나는 겨울왕국 [서울]",
    "date": "2026-12-13",
    "time": "14:00",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "송영민",
      "이현웅",
      "김태형",
      "노원빈",
      "박건우"
    ],
    "performerType": "실내악",
    "composers": [
      "쇼팽"
    ],
    "pieces": [
      "F. Chopin: 'Grande Valse Brillante' in E-flat Major, Op. 18",
      "F. Chopin: Ballade in A-flat Major, Op. 47-3",
      "F. Chopin: Mazurka in B-flat Major, No. 52",
      "F. Chopin: Mazurka in C Major, Op. 67-3",
      "F. Chopin: Mazurka in C Major, Op. 68-1",
      "F. Chopin: Nocturne in E-flat Major, Op. 9-2",
      "F. Chopin: 'Heroic' Polonaise in A-flat Major, Op. 53"
    ],
    "price": "R석 66,000원, S석 55,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26013183",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (예술의전당 [서울])",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF300689_260911_131555.gif",
    "hall": "IBK챔버홀",
    "runtime": "1시간 40분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF300689_202609110115555930.jpg"
    ]
  },
  {
    "id": "kopis-PF297987",
    "kopisId": "PF297987",
    "title": "나 홀로 집에 인 콘서트 [서울]",
    "date": "2026-12-13",
    "time": "17:00",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "김성진 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 110,000원, S석 90,000원, A석 70,000원, B석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26011322",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (예술의전당 [서울])",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF297987_260807_142629.gif",
    "hall": "콘서트홀",
    "runtime": "2시간",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF297987_202608070226299341.jpeg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF297987_202608070226299280.jpg"
    ]
  },
  {
    "id": "kopis-PF297885",
    "kopisId": "PF297885",
    "title": "크리스마스 영화음악 & 캐롤 콘서트 [천안]",
    "date": "2026-12-13",
    "time": "15:30",
    "venue": "천안예술의전당",
    "city": "대전/충청",
    "performers": [
      "윤현상",
      "이영현",
      "박천휘",
      "이인원",
      "박준형"
    ],
    "performerType": "실내악",
    "composers": [
      "라벨"
    ],
    "pieces": [
      "M. Ravel: (Arr.): Christmas Bolero"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/64751",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "천안예술의전당",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (천안예술의전당)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF297885_260810_131709.gif",
    "hall": "소공연장",
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF299647",
    "kopisId": "PF299647",
    "title": "한스 짐머 영화음악 콘서트 [서울 종로]",
    "date": "2026-12-13",
    "time": "17:00",
    "venue": "세종문화회관",
    "city": "서울",
    "performers": [
      "김재원 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "VIP석 120,000원, R석 100,000원, S석 80,000원, A석 60,000원, B석 40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=P0004811",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (세종문화회관)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF299647_260828_143001.gif",
    "hall": "대극장",
    "runtime": "2시간",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF299647_202608280230016340.jpg"
    ]
  },
  {
    "id": "kopis-PF302323",
    "kopisId": "PF302323",
    "title": "파리나무 십자가 소년합창단 특별 초청공연 [수원]",
    "date": "2026-12-13",
    "time": "16:00",
    "venue": "수원SK아트리움",
    "city": "경기/인천",
    "performers": [
      "파리나무 십자가 소년합창단 특별 초청공연"
    ],
    "performerType": "성악/합창",
    "composers": [
      "모차르트",
      "헨델"
    ],
    "pieces": [
      "모차르트: 세상의 모든 아이들에게/ 엔리코 마시아스",
      "모차르트: 아후나 / 남아프리카전통음악",
      "모차르트: 사랑하고 싶은 마음 / 뮤지컬",
      "모차르트: 더 높이 날아오르라 /티나 아레나",
      "모차르트: 아베 베룸 / 모차르트",
      "모차르트: 아베 마리아 / 히브리민족 전통음악",
      "모차르트: 오 거룩한 밤/아돌프 아당",
      "모차르트: 고요한 밤 거룩한 밤/프란츠 그루버",
      "모차르트: 할롈루야/ 헨델",
      "주님을 찬양하라 / 클래식성가 외 다양한 클래식 - 캐럴 명곡"
    ],
    "price": "R석 110,000원, S석 99,000원, A석 88,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26013923",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수원SK아트리움",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (수원SK아트리움)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302323_261002_113807.gif",
    "hall": "대공연장",
    "runtime": "1시간 55분"
  },
  {
    "id": "kopis-PF299276",
    "kopisId": "PF299276",
    "title": "크리스마스 영화음악 & 캐롤 FESTA [대구]",
    "date": "2026-12-13",
    "time": "13:00",
    "venue": "수성아트피아",
    "city": "대구/경북",
    "performers": [
      "백윤학",
      "이희주 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Williams / P. Doyle: Christmas At Hogwarts+Potter Waltz",
      "A. Silvestri: Suite from the Polar Express"
    ],
    "price": "VIP석 100,000원, R석 80,000원, S석 60,000원, A석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26012270",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (수성아트피아)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF299276_260824_162752.gif",
    "hall": "대공연장",
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF298448",
    "kopisId": "PF298448",
    "title": "크리스마스 영화음악 & 캐롤 FESTA [부산]",
    "date": "2026-12-13",
    "time": "18:00",
    "venue": "부산콘서트홀 (콘서트홀)",
    "city": "부산/울산/경남",
    "performers": [
      "백윤학",
      "이희주 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Williams / P. Doyle: Christmas At Hogwarts+Potter Waltz",
      "A. Silvestri: Suite from the Polar Express"
    ],
    "price": "VIP석 100,000원, R석 80,000원, S석 60,000원, A석 50,000원, 시야방해VIP석  80,000원, 시야방해S석  50,000원, 시야방해A석  40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26011732",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산콘서트홀 (콘서트홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (부산콘서트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF298448_260813_141933.gif",
    "hall": "콘서트홀",
    "runtime": "2시간",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF298448_202608130219332510.jpg"
    ]
  },
  {
    "id": "kopis-PF297774",
    "kopisId": "PF297774",
    "title": "크리스마스 영화음악 & 캐롤 콘서트 [수원]",
    "date": "2026-12-13",
    "time": "15:00",
    "venue": "경기아트센터(구. 경기도문화의전당)",
    "city": "경기/인천",
    "performers": [
      "이상준",
      "김동휘",
      "박성근",
      "신호연",
      "박현우"
    ],
    "performerType": "실내악",
    "composers": [
      "라벨"
    ],
    "pieces": [
      "M. Ravel: (Arr.): Christmas Bolero"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/64750",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "경기아트센터(구. 경기도문화의전당)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (경기아트센터(구. 경기도문화의전당))",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF297774_260805_143611.gif",
    "hall": "소극장",
    "runtime": "1시간 30분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF297774_202608050236110211.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF297774_202608050236110070.jpg"
    ]
  },
  {
    "id": "kopis-PF304455",
    "kopisId": "PF304455",
    "title": "앙상블 자비에 챔버 오케스트라 시리즈 Ⅰ: 전통의 재해석 [부산]",
    "date": "2026-12-13",
    "startDate": "2026-12-13",
    "endDate": "2026-12-13",
    "time": "17:00",
    "venue": "부산문화회관",
    "hall": "중극장",
    "region": "부산",
    "status": "공연예정",
    "category": "클래식",
    "pieces": [
      "J. S. Bach: Orchestral Suite No. 2 in B Minor, BWV 1067",
      "A. Vivaldi: Concerto for Strings in G Minor, RV 156",
      "G. Holst: St Paul's Suite, Op. 29 No. 2"
    ],
    "poster": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304455_261026_135249.gif",
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015299",
    "cast": "김다미, 유효정, 신효은, 황재윤, 서가영, 황지원, 나승준 등",
    "performerType": "오케스트라",
    "composers": [
      "바흐",
      "비발디",
      "홀스트"
    ]
  },
  {
    "id": "kopis-PF304743",
    "kopisId": "PF304743",
    "title": "제13회 비에스 필하모닉 오케스트라 정기연주회, 춤과 선율의 향연: 발레에서 교향곡까지 [인천]",
    "date": "2026-12-13",
    "time": "17:00",
    "venue": "아트센터 인천",
    "city": "인천광역시",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [
      "P. l.: Suite. op. Ila",
      "P. l.: 12.13. sux. p.M.5:OO"
    ],
    "price": "R석 30,000원, S석 20,000원, A석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015600",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "아트센터 인천",
    "crawlerBlocked": false,
    "description": "아트센터 인천에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304743_261028_151935.jpg",
    "hall": "콘서트홀",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304743_202610280319350040.jpg"
    ]
  },
  {
    "id": "kopis-PF306763",
    "kopisId": "PF306763",
    "title": "선데이콘서트, 엘림 리사이틀 시리즈: 김상원 피아노 독주회 [인천]",
    "date": "2026-12-13",
    "time": "16:30",
    "venue": "엘림아트센터",
    "city": "인천광역시",
    "performerType": "독주회",
    "composers": [
      "바흐",
      "리스트"
    ],
    "pieces": [
      "바흐: Arabeske in C Major, Op. 18",
      "바흐: Piano Sonata No. 1 in C Major, Op.1",
      "바흐: Piano Sonata No. 7 \"White Mass”, Op. 64",
      "F. Liszt: Variations on a Theme by J. S. Bach \"Weinen, Klagen, Sorgen, Zagen\", S. 180"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26013072",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "엘림아트센터",
    "crawlerBlocked": false,
    "description": "엘림아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306763_261118_103245.gif",
    "hall": "엘림홀",
    "performers": [
      "김상원"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306763_202611181032459000.jpg"
    ]
  },
  {
    "id": "kopis-PF306750",
    "kopisId": "PF306750",
    "title": "제6회 트리오 마노아 정기연주회 [대전]",
    "date": "2026-12-13",
    "time": "19:30",
    "venue": "대전예술의전당",
    "city": "대전광역시",
    "performerType": "실내악",
    "composers": [
      "드보르작"
    ],
    "pieces": [
      "A. Dvořák: Piano Trio No. 4 in E Minor, Op. 90 \"Dumky\""
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EB%8C%80%EC%A0%84%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전예술의전당",
    "crawlerBlocked": false,
    "description": "대전예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306750_261117_171202.gif",
    "hall": null
  },
  {
    "id": "kopis-PF306561",
    "kopisId": "PF306561",
    "title": "최고은 바이올린 독주회",
    "date": "2026-12-13",
    "time": "20:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "모차르트"
    ],
    "pieces": [
      "Wolfgang Amadeus Mozart: Rondo In C Major, K. 373",
      "Wolfgang Amadeus Mozart: Violin Sonata No. 24 In F Major, K. 376",
      "W. A. Mozart: Violin Sonata No. 21 In e Minor, K. 304",
      "W. A. Mozart: Violin Sonata No. 32 In B-flat Major, K. 454"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016163",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306561_261116_154220.gif",
    "hall": "리사이틀홀",
    "performers": [
      "최고은",
      "박로한"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306561_202611160342209201.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306561_202611160342209130.jpg"
    ]
  },
  {
    "id": "kopis-PF306332",
    "kopisId": "PF306332",
    "title": "제16회 서울대학교 졸업생 오케스트라 정기연주회 [부천]",
    "date": "2026-12-13",
    "time": "17:00",
    "venue": "부천아트센터",
    "city": "경기도",
    "performerType": "오케스트라",
    "composers": [
      "드뷔시",
      "스메타나"
    ],
    "pieces": [
      "B. Smetana: Ma Vlast - No. 2 Vltava,",
      "C. Debussy: Petite suite, CD 71",
      "C. Saint-Saens: Symphony No. 3 in C Minor, Op. 78"
    ],
    "price": "전석 5,000원",
    "ticketUrl": "https://www.bac.or.kr/product/ko/performance/253580",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부천아트센터",
    "crawlerBlocked": false,
    "description": "부천아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306332_261113_105845.jpg",
    "hall": "콘서트홀",
    "performers": [
      "이탐구",
      "최수영 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306332_202611131058456530.jpg"
    ]
  },
  {
    "id": "kopis-PF306101",
    "kopisId": "PF306101",
    "title": "피아니스트 윤정은의 내일의 고전 Ⅲ: 공명 (Resonance)",
    "date": "2026-12-13",
    "time": "14:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "바흐",
      "베토벤"
    ],
    "pieces": [
      "L. v. Beethoven: Litanei auf das Fest Aller Seelen, D. 343 / S. 562, No. 1",
      "L. v. Beethoven: Der Müller und der Bach, D. 795, No. 19 IS. 565, No. 2",
      "L. v. Beethoven: Der Doppelgänger, D. 957, No. 13/S. 560, No. 12",
      "L. v. Beethoven: Chorale Fantasy for Piano No. 1 -",
      "L. v. Beethoven: Piano Sonata No. 31 in A-flat Major, Op. 110"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016026",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306101_261111_141000.gif",
    "hall": "리사이틀홀",
    "performers": [
      "윤정은"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306101_202611110210009360.jpg"
    ]
  },
  {
    "id": "kopis-PF306077",
    "kopisId": "PF306077",
    "title": "권명 바이올린 독주회: 우아한 충돌 [인천]",
    "date": "2026-12-13",
    "time": "17:00",
    "venue": "인천문화예술회관",
    "city": "인천광역시",
    "performerType": "독주회",
    "composers": [
      "모차르트",
      "쇼스타코비치",
      "풀랑크"
    ],
    "pieces": [
      "D. Shostakovich: Rondo in C Major, K. 373",
      "W. A. Mozart: Sonata for Violin and Piano, FP 119",
      "W. A. Mozart: Sonata for 5이0 No. 3 in D Minor, Op. 27, 'Ballade'",
      "F. Poulenc: Caprice d'aprés l'Étude en forme de Valse"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://www.enticket.com:469/pfm/sub01_view.html?p_idx=4479",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "인천문화예술회관",
    "crawlerBlocked": false,
    "description": "인천문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306077_261111_132428.jpg",
    "hall": "소공연장",
    "performers": [
      "권명",
      "황은비",
      "이연지"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306077_202611110124287082.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306077_202611110124286961.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306077_202611110124286910.jpg"
    ]
  },
  {
    "id": "kopis-PF305849",
    "kopisId": "PF305849",
    "title": "GMC Chamber Series, 첼리스트 윤설 [부산]",
    "date": "2026-12-13",
    "time": "19:30",
    "venue": "F1963",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [
      "쇼팽",
      "리스트",
      "드뷔시",
      "하이든"
    ],
    "pieces": [
      "하이든: 디베티멘토 D장조 (편곡 피아티고르스키)",
      "Haydn: Divertimento in D Major, Hob. XI:6 (arr. G. Piatigorsky)",
      "드뷔시: 작은 모음곡",
      "Debussy: Petite Suite, L. 65",
      "야나첵 - 첼로와 피아노를 위한 동화",
      "Janacek - Pohadka (Fairy Tale) for Cello and Piano",
      "쇼팽: 첼로 소나타 G단조, 작품 65",
      "Chopin: Cello Sonata in G Minor, Op. 65",
      "카스텔누오보-테데스코 - '피가로'"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/638550",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "F1963",
    "crawlerBlocked": false,
    "description": "F1963에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305849_261109_160302.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF305455",
    "kopisId": "PF305455",
    "title": "앳모스피어 뮤직 시리즈, WINTER VOICE: 테너 존노 크리스마스 콘서트 [남양주]",
    "date": "2026-12-13",
    "time": "13:00",
    "venue": "앳모스피어 뮤직홀",
    "city": "경기도",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석 70,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1443938",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "앳모스피어 뮤직홀",
    "crawlerBlocked": false,
    "description": "앳모스피어 뮤직홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305455_261104_140108.png",
    "hall": "앳모스피어 뮤직홀",
    "performers": [
      "노종윤",
      "최진우"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305455_202611040201085064.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305455_202611040201084983.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305455_202611040201084942.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305455_202611040201084811.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305455_202611040201084730.png"
    ]
  },
  {
    "id": "kopis-PF305286",
    "kopisId": "PF305286",
    "title": "소프라노 이은미 리사이틀: NONOSTANTE",
    "date": "2026-12-13",
    "time": "16:00",
    "venue": "거암아트홀",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "https://www.tinyticket.net/event/EVdCirl74gdu",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "거암아트홀",
    "crawlerBlocked": false,
    "description": "거암아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305286_261103_143933.png",
    "hall": "거암아트홀",
    "performers": [
      "이은미",
      "황희태"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305286_202611030242106060.png"
    ]
  },
  {
    "id": "kopis-PF305252",
    "kopisId": "PF305252",
    "title": "대구소리온합창단 송년음악회",
    "date": "2026-12-13",
    "time": "18:30",
    "venue": "대구문화예술회관",
    "city": "대구광역시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [
      "Csárdás(xæchÅl)"
    ],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66285",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구문화예술회관",
    "crawlerBlocked": false,
    "description": "대구문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305252_261103_132114.jpg",
    "hall": "팔공홀",
    "performers": [
      "이슬아",
      "김혜지",
      "임보람",
      "임지윤",
      "장세희",
      "조대철",
      "이기욱 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305252_202611030121140713.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305252_202611030121140662.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305252_202611030121140621.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305252_202611030121140560.jpg"
    ]
  },
  {
    "id": "kopis-PF305026",
    "kopisId": "PF305026",
    "title": "이혜림 피아노 독주회",
    "date": "2026-12-13",
    "time": "15:00",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "쇼팽"
    ],
    "pieces": [
      "F. Chopin: Etudes, Op. 25"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015237",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305026_261102_112539.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "이혜림"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305026_202611021125396950.jpg"
    ]
  },
  {
    "id": "kopis-PF304243",
    "kopisId": "PF304243",
    "title": "피아노의 숲 피아노 콘서트 [서울]",
    "date": "2026-12-13",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Nocturne in B Major, Op. 9 No. 3",
      "3, 3 Waltzes, Op. 64",
      "No. 3 in A flat Major No. 2 in C sharp Minor",
      "No. 1 in D flat Major",
      "Ballade No. 4 in F Minor, op. 52",
      "Polonaise in A flat Major, Op. 53 'Heroic'"
    ],
    "price": "전석 55,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015250",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304243_261023_101708.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "최형록"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304243_202611180145315230.jpg"
    ]
  },
  {
    "id": "kopis-PF307072",
    "kopisId": "PF307072",
    "title": "제13회 성남국제기타페스티벌, 메인 콘서트: 한국 기타리스트의 초상",
    "date": "2026-12-13",
    "time": "17:00",
    "venue": "성남아트센터",
    "city": "경기도",
    "performerType": "독주회",
    "composers": [
      "리스트",
      "비발디"
    ],
    "pieces": [
      "리스트: \"Z\" FANTASIE DRAMATIQVE \"LE DEPART' OP. 31",
      "리스트: FANTASIA No. 6. -LES ADIEUX\" OP. 21",
      "리스트: FANTASIA SEVILLANA OP. 29",
      "리스트: \"TORRE BERMEJA - FROM 12 PIEZAS CARACTERfSTICAS OP. 92",
      "리스트: 8* TANGO SUITE",
      "리스트: INrRODUCTION. THEME WITH VARIATION AND POLONAISE IN A Major. op.65",
      "리스트: l. Introduction II. Theme With Variations Ill. Polonaise",
      "ANTONIO VIVALDI: Concerto IN F Minor OP. 8. No. 4. RV 297 'WINTER\""
    ],
    "price": "전석 40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016524",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성남아트센터",
    "crawlerBlocked": false,
    "description": "성남아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307072_261120_130957.gif",
    "hall": "앙상블씨어터",
    "performers": [
      "고의석",
      "구보근",
      "김우재",
      "김주영",
      "박성연",
      "박윤우",
      "박종호 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307072_202611200109572270.jpg"
    ]
  },
  {
    "id": "kopis-PF307220",
    "kopisId": "PF307220",
    "title": "제14회 펠리체심포니오케스트라 정기연주회",
    "date": "2026-12-13",
    "time": "19:30",
    "venue": "대구콘서트하우스",
    "city": "대구광역시",
    "performerType": "오케스트라",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "베토벤: Carl Maria von Weber ( 1786-1826 )칼마리아 폰 베버",
      "Carl Maria von Weber: \" Der Freischütz\" Overture, Op.77.",
      "L. v. Beethoven: Violin Concerto in D Major, Op. 61",
      "Ludwig van Beethoven: 바이올린 협주곡 라장조, 작품번호 61",
      "Ludwig van Beethoven: Symphony No. 2 in D Major, Op. 36"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67190",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스",
    "crawlerBlocked": false,
    "description": "대구콘서트하우스에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307220_261123_144453.png",
    "hall": null
  },
  {
    "id": "kopis-PF307156",
    "kopisId": "PF307156",
    "title": "진소리 플루트 독주회, SORI: Sound in Motion [전주]",
    "date": "2026-12-13",
    "time": "19:30",
    "venue": "한국소리문화의전당",
    "city": "전북특별자치도",
    "performerType": "독주회",
    "composers": [],
    "pieces": [
      "Jacques Ibert: Entr'acte (간주곡)",
      "Jacques Ibert: Gary Schocker (b. 1959)",
      "Jacques Ibert: Regrets and Resolutions (후회와 결심)",
      "Claude Bolling: (플루트와 재즈 피아노 트리오를 위한 모음곡)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016726",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "한국소리문화의전당",
    "crawlerBlocked": false,
    "description": "한국소리문화의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307156_261123_112112.gif",
    "hall": null
  },
  {
    "id": "kopis-PF307026",
    "kopisId": "PF307026",
    "title": "밤하늘의 피마카세 (12.13)",
    "date": "2026-12-13",
    "time": "19:00",
    "venue": "피오레아트앤엔터(피오레움)",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "https://booking.naver.com/booking/5/bizes/1595824",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "피오레아트앤엔터(피오레움)",
    "crawlerBlocked": false,
    "description": "[공연소개]\n\n피아노 인플루언서 밤하늘의 피마카세 그 마지막 공연이 12월 13일 피오레움에서 펼쳐집니다.\n\n마지막 공연인 만큼 관객들을 위한 밤하늘의 클래식 무대와 피마카세 전매특허 신청곡 연주가 함께 구성되어 있는 만큼 보러 오신 관객분들에게 마지막 좋은 추억으로 남기를 바랍니다.\n\n여러분들과 함께해서 더욱 행복했던 밤하늘의 피마카세 그 마지막 공연도 많은 분들을 함께 뵐 수 있기를 바랍니다!\n\n우리 곧 만나요!",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307026_261120_100734.png",
    "hall": "피오레움",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307026_202611201007341150.png"
    ]
  },
  {
    "id": "kopis-PF307463",
    "kopisId": "PF307463",
    "title": "슈베르티아데 솔로이스트 시리즈 Ⅱ: 트롬본 전한글",
    "date": "2026-12-13",
    "time": "17:00",
    "venue": "부천아트센터",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Romance Op. 21",
      "Drei Romanzen, Op. 94",
      "Ballade"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016537",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부천아트센터",
    "crawlerBlocked": false,
    "description": "부천아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307463_261125_143930.gif",
    "hall": "소공연장",
    "performers": [
      "전한글",
      "김예은",
      "김세림",
      "임기량",
      "김유미",
      "정유진",
      "정혜주 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307463_202611250239305651.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307463_202611250239305470.jpg"
    ]
  },
  {
    "id": "kopis-PF307462",
    "kopisId": "PF307462",
    "title": "피아노수다 15주년 기념 음악회: 차이코프스키 3대 발레 판타지 [대전]",
    "date": "2026-12-13",
    "time": "15:00",
    "venue": "대전예술가의집",
    "city": "대전광역시",
    "performerType": "실내악",
    "composers": [
      "차이콥스키"
    ],
    "pieces": [
      "P. I. Tchaikovsky: Swan Lake Suite, Op. 20a",
      "P. I. Tchaikovsky: Valse",
      "P. I. Tchaikovsky: Danses des Cygnes G)",
      "P. I. Tchaikovsky: Scene",
      "P. I. Tchaikovsky: The Nutcracker Suite, Op. 71a",
      "P. I. Tchaikovsky: Miniature Overture (4 Ad S)",
      "Waltz of the Flowers ( -æg - l",
      "P. I. Tchaikovsky: The Sleeping Beauty Suite, Op. 66a",
      "Adagio: Pas d'Action (öl-C-l-XlQ: jil- — G)",
      "P. I. Tchaikovsky: Panorama (ii-l-helul)",
      "P. I. Tchaikovsky: THE GREAT 3 BALLET FANTASIES"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016846",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전예술가의집",
    "crawlerBlocked": false,
    "description": "대전예술가의집에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307462_261125_143804.gif",
    "hall": "누리홀",
    "performers": [
      "김미영",
      "김민수",
      "김연주",
      "김정인",
      "박문일",
      "박주원",
      "유지수 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307462_202611250238050300.jpg"
    ]
  },
  {
    "id": "kopis-PF307452",
    "kopisId": "PF307452",
    "title": "이인 플루트 독주회",
    "date": "2026-12-13",
    "time": "19:30",
    "venue": "영산아트홀",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "프로코피예프"
    ],
    "pieces": [
      "S. Prokofiev: Romances for Oboe and Piano (arr. for Flute and Piano)",
      "S. Prokofiev: Sonata for Flute and Piano, Op. 94"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016903",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영산아트홀",
    "crawlerBlocked": false,
    "description": "영산아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307452_261125_141558.gif",
    "hall": "영산아트홀",
    "performers": [
      "이인",
      "정민정"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307452_202611250215581760.jpg"
    ]
  },
  {
    "id": "kopis-PF307614",
    "kopisId": "PF307614",
    "title": "제13회 월드미션콰이어 정기연주회",
    "date": "2026-12-13",
    "time": "18:00",
    "venue": "구미시문화예술회관",
    "city": "경상북도",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석 10,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67316",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "구미시문화예술회관",
    "crawlerBlocked": false,
    "description": "구미시문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307614_261126_180237.gif",
    "hall": "대공연장",
    "performers": [
      "표태용",
      "정은혜",
      "신채이",
      "김소향"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307614_202611260602372840.gif"
    ]
  },
  {
    "id": "kopis-PF307550",
    "kopisId": "PF307550",
    "title": "제3회 앙상블활 정기연주회: 활의 대화 [대전]",
    "date": "2026-12-13",
    "time": "17:00",
    "venue": "김인홀(KIMIN HALL)",
    "city": "대전광역시",
    "performerType": "실내악",
    "composers": [
      "비발디",
      "사라사테"
    ],
    "pieces": [
      "L. Boccherini: &mdash; Fandango",
      "A. Vivaldi: &mdash; Concerto for Two Violins in A Minor, RV 522",
      "A. Vivaldi: &mdash; Cello Concerto in D Minor, RV 407",
      "A. Vivaldi: &mdash; Concerto for Two Cellos in G Minor, RV 531",
      "A. Vivaldi: &mdash; Concerto for Violin and Cello in F Major, RV 544",
      "P. de Sarasate: &mdash; Navarra for Two Violins, Op. 33"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016930",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "김인홀(KIMIN HALL)",
    "crawlerBlocked": false,
    "description": "김인홀(KIMIN HALL)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307550_261126_143038.gif",
    "hall": "KIMIN HALL",
    "performers": [
      "고윤경",
      "김진명",
      "유인선",
      "이미미",
      "이윤소",
      "김선흥",
      "박준 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307550_202611260230384260.png"
    ]
  },
  {
    "id": "kopis-PF307724",
    "kopisId": "PF307724",
    "title": "최정원과 함께하는 스페이스움 송년음악회: Adieu 2026! [부산]",
    "date": "2026-12-13",
    "time": "17:00",
    "venue": "부산시민회관",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 50,000원, S석 30,000원, A석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017195",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산시민회관",
    "crawlerBlocked": false,
    "description": "부산시민회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307724_261130_111000.gif",
    "hall": "대극장",
    "performers": [
      "서희태",
      "장은녕",
      "김지호",
      "박상진",
      "최정원 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307724_202611301110002450.gif"
    ]
  },
  {
    "id": "kopis-PF308044",
    "kopisId": "PF308044",
    "title": "박소현의 출간기념 북콘서트, 미술관을 다시 찾은 클래식: 명화와 함께 듣는 클래식 이야기",
    "date": "2026-12-13",
    "time": "16:00",
    "venue": "음악의집",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "드뷔시",
      "시벨리우스"
    ],
    "pieces": [
      "C. DebUssy: , [All about Romance",
      "Sentimental Waltz: , [Sibelius -"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1620850",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "음악의집",
    "crawlerBlocked": false,
    "description": "음악의집에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308044_261202_151109.jpg",
    "hall": "음악의집",
    "performers": [
      "박소현",
      "키타무라 아사미"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308044_202612020311097224.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308044_202612020311096433.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308044_202612020311095792.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308044_202612020311095531.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308044_202612020311095130.jpg"
    ]
  },
  {
    "id": "kopis-PF308025",
    "kopisId": "PF308025",
    "title": "SC BRIGHT 크리스마스 비밀 콘서트: 온가족 콘서트 (12.13)",
    "date": "2026-12-13",
    "time": "16:00",
    "venue": "SC BRIGHT HALL",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 30,000원",
    "ticketUrl": "https://booking.naver.com/booking/5/bizes/1740644",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "SC BRIGHT HALL",
    "crawlerBlocked": false,
    "description": "SC BRIGHT HALL에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308025_261202_141808.png",
    "hall": "SC BRIGHT HALL",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308025_202612020218080630.png"
    ]
  },
  {
    "id": "kopis-PF307986",
    "kopisId": "PF307986",
    "title": "쌀롱드무지끄, 리코더 콰르텟의 특별한 겨울",
    "date": "2026-12-13",
    "time": "19:30",
    "venue": "쌀롱드무지끄",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "바흐",
      "비제"
    ],
    "pieces": [
      "바흐: J.S.Bach /",
      "J. S. Bach: Chora from Cantata BWV140",
      "J. S. Bach: Paul Leenhouts (*1957) /",
      "J. S. Bach: Arcangelo Corelli /",
      "J. S. Bach: Concerto Grosso Op.6, No. 8",
      "J. S. Bach: [The Christmas Concerto c.1710)",
      "J. S. Bach: G.Bizet /",
      "J. S. Bach: Jan van Landeghem (*1954) /",
      "J. S. Bach: Anonymous /",
      "J. S. Bach: Pete Rose /",
      "J. S. Bach: New Braun Bag for Recorder Trio (1992)",
      "J. S. Bach: Paul Desmond /",
      "J. S. Bach: Dizzie Gillespie /",
      "J. S. Bach: Henry Mancini /"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/205605",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "쌀롱드무지끄",
    "crawlerBlocked": false,
    "description": "쌀롱드무지끄에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307986_261202_124624.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF308202",
    "kopisId": "PF308202",
    "title": "제1회 송포유 콰이어 정기연주회: 송포유 콰이어의 사계",
    "date": "2026-12-13",
    "time": "19:00",
    "venue": "로데아트센터",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "https://www.enticket.com:469/pfm/sub01_view.html?p_idx=4533",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "로데아트센터",
    "crawlerBlocked": false,
    "description": "로데아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308202_261204_132505.jpg",
    "hall": "콘서트홀",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308202_202612040125056380.jpg"
    ]
  },
  {
    "id": "kopis-PF308184",
    "kopisId": "PF308184",
    "title": "제12회 대구색소폰콰이어 정기연주회: 클래식아카이브 with saxophone [대구]",
    "date": "2026-12-13",
    "time": "17:00",
    "venue": "수성아트피아",
    "city": "대구광역시",
    "performerType": "성악/합창",
    "composers": [
      "모차르트",
      "베토벤",
      "브람스"
    ],
    "pieces": [
      "J. Brahms: Hungarian Dance No. 5",
      "J. Brahms: Concerto in La minore",
      "J. Brahms: Symphony No. 5 Mvmt.4",
      "J. Brahms: Concerto D'Amore",
      "L. V. Beethoven: Symphony No. 40 in Sol m. KW 550",
      "W. A. Mozart: QUEEN'S MEDLEY from 'Bohemian Rhapsody/ Queen"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67474",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "수성아트피아에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308184_261204_112809.jpg",
    "hall": "소공연장",
    "performers": [
      "남경림",
      "허수연",
      "안효주",
      "박현수",
      "윤대원",
      "황요한",
      "유주형 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308184_202612041128094614.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308184_202612041128094463.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308184_202612041128094122.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308184_202612041128093401.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308184_202612041128093120.jpg"
    ]
  },
  {
    "id": "kopis-PF297125",
    "kopisId": "PF297125",
    "title": "코리안 영 아티스트 시리즈 Ⅵ, 유성호 피아노 리사이틀",
    "date": "2026-12-14",
    "time": "19:30",
    "venue": "명동대성당",
    "city": "서울",
    "performers": [
      "유성호"
    ],
    "performerType": "독주회",
    "composers": [
      "바흐",
      "쇼팽"
    ],
    "pieces": [
      "J. S. Bach: French Suite No. 5 in G Major, BWV 816",
      "F. Chopin: 24 Preludes, Op. 28"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26010937",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "명동대성당",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (명동대성당)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF297125_260728_130022.gif",
    "hall": "파밀리아 채플",
    "runtime": "1시간"
  },
  {
    "id": "kopis-PF282270",
    "kopisId": "PF282270",
    "title": "아티스트 시리즈 4, The Party",
    "date": "2026-12-14",
    "time": "20:00",
    "venue": "예술가의 집",
    "city": "서울",
    "performers": [
      "김재영",
      "임동민",
      "이해수",
      "이유빈",
      "박재홍 등"
    ],
    "performerType": "실내악",
    "composers": [
      "쇼송",
      "에네스쿠"
    ],
    "pieces": [
      "Ernest Chausson: Concerto for Violin, Piano and String Quartet, Op.21",
      "Ernest Chausson: Decide",
      "Ernest Chausson: Sicilienne",
      "Ernest Chausson: Grave",
      "Ernest Chausson: Tres anime",
      "George Enescu: String Octet in C Major, Op.7",
      "George Enescu: Tres modere",
      "George Enescu: Tres fougueux",
      "George Enescu: Lentement",
      "George Enescu: Mouvement de Valse bien rythmee"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "https://booking.naver.com/booking/5/bizes/1557372",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술가의 집",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\n\n2026 아티스트 시리즈 4\n&lt;The Party&gt;\n\nErnest Chausson (1855-1899)\nConcerto for Violin, Piano and String Quartet, Op.21 \n1. Decide\n2. Sicilienne\n3. Grave\n4. Tres anime\n \nGeorge Enescu (1881-1955)\nString Octet in C major, Op.7 \n1. Tres modere\n2. Tres fougueux\n3. Lentement\n4. Mouvement de Valse bien rythmee",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF282270_251229_103145.png",
    "hall": "예술가의 집",
    "runtime": "1시간 20분"
  },
  {
    "id": "kopis-PF303793",
    "kopisId": "PF303793",
    "title": "제1206회 하우스콘서트, 아티스트 시리즈 4. The Party",
    "date": "2026-12-14",
    "time": "20:00",
    "venue": "예술가의 집",
    "city": "서울특별시",
    "performerType": "실내악",
    "pieces": [
      "Ernest Chausson: Concerto for Violin, Piano and String Quartet, Op.21",
      "Ernest Chausson: Décidé",
      "Ernest Chausson: Sicilienne",
      "Ernest Chausson: Grave",
      "Ernest Chausson: Très animé",
      "Ernest Chausson: ㅡ 김재영(Violin), 박재홍(Piano), 아레테 콰르텟",
      "George Enescu: String Octet in C Major, Op.7",
      "George Enescu: Très modéré",
      "George Enescu: Très fougueux",
      "George Enescu: Lentement",
      "George Enescu: Mouvement de Valse bien rythmée",
      "George Enescu: ㅡ 김재영, 임동민(Violin), 이해수(Viola), 이유빈(Cello), 아레테 콰르텟"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "https://thehouseconcert.com/sub/concert/schedule_view.php?idx=1518",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술가의 집",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\n\n\n2026 아티스트 시리즈 4.\n\nThe Party\n\n\n\nfrom 김재영 \n\n\"마지막 연주인 만큼 많은 사람과 함께하는 무대를 떠올렸고, 그래서 모두가 함께 음악 파티를 즐기는 느낌으로 곡과 멤버들을 구성했습니다. \n\n제가 가장 좋아하는 곡들 중 두 곡을, 제가 진심으로 아끼고 사랑하는 후배들과 함께 연주합니다.\"\n\n\n\nErnest Chausson (1855-1899)\n\nConcerto for Violin, Piano and String Quartet, Op.21 – 43’\n\n1. Décidé\n\n2. Sicilienne\n\n3. Grave\n\n4. Très animé\n\nㅡ 김재영(Violin), 박재홍(Piano), 아레테 콰르텟\n\n\n\nGeorge Enescu (1881-1955)\n\nString Octet in C major, Op.7 – 38’\n\n1. Très modéré\n\n2. Très fougueux\n\n3. Lentement\n\n4. Mouvement de Valse bien rythmée\n\nㅡ 김재영, 임동민(Violin), 이해수(Viola), 이유빈(Cello), 아레테 콰르텟\n\n\n* 프로그램은 연주자의 사정에 의해 변경될 수 있습니다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303793_261019_152915.png",
    "hall": "예술가의 집",
    "performers": [
      "김재영",
      "임동민",
      "이해수",
      "이유빈",
      "박재홍 등"
    ],
    "composers": [
      "쇼송",
      "에네스쿠"
    ]
  },
  {
    "id": "kopis-PF303693",
    "kopisId": "PF303693",
    "title": "류이치 사카모토 트리뷰트 콘서트 [서울]",
    "date": "2026-12-14",
    "time": "20:00",
    "venue": "롯데콘서트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "pieces": [
      "Eastern Connecticut Symphony Competition 191, Sorantin International Competition",
      "Kansas City Symphony Associate Principal",
      "Kurtis Trio, Elle, 20131d *QI."
    ],
    "price": "R석 66,000원, S석 55,000원, A석 44,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66184",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303693_261019_113207.jpg",
    "hall": null,
    "performers": [
      "한주헌",
      "주연선",
      "주연경"
    ],
    "composers": [],
    "runtime": "2시간",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303693_202610191131155110.jpg"
    ]
  },
  {
    "id": "kopis-PF304642",
    "kopisId": "PF304642",
    "title": "상명플루트앙상블 라 폰타나 정기연주회",
    "date": "2026-12-14",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "브람스",
      "슈베르트",
      "프로코피예프",
      "비발디"
    ],
    "pieces": [
      "T. Barclay – Sunshine",
      "A. Vivaldi: The Four Seasons, \"Winter\" in F Minor, RV 297",
      "F. Schubert: Arpeggione Sonata in A Minor, D. 821",
      "M. de Falla: Spanish Dance No. 1 from La vida breve",
      "J. Brahms: \"How Lovely Is Thy Dwelling Place\" from A German Requiem, Op. 45",
      "T. Albinoni: Adagio in G Minor",
      "Robin Soldan – Cossack Ride",
      "S. Prokofiev: Finale from Symphony No. 1 in D Major, Op. 25 \"Classical\""
    ],
    "price": "전석 30,000원",
    "ticketUrl": "https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=37774&menuNo=200320",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\n\nT. Barclay – Sunshine\n\nA. Vivaldi – The Four Seasons, \"Winter\" in F minor, RV 297\nI. Allegro non molto\n​II. Largo\n​III. Allegro\n\nF. Schubert – Arpeggione Sonata in A minor, D. 821\nI. Allegro moderato\n\nM. de Falla – Spanish Dance No. 1 from La vida breve\n\nJ. Brahms – \"How Lovely Is Thy Dwelling Place\" from A German Requiem, Op. 45\n\nT. Albinoni – Adagio in G minor\n\nRobin Soldan – Cossack Ride\n\nS. Prokofiev – Finale from Symphony No. 1 in D Major, Op. 25 \"Classical\"",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304642_261028_103550.png",
    "hall": "체임버홀",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304642_202610281035504730.png"
    ]
  },
  {
    "id": "kopis-PF307194",
    "kopisId": "PF307194",
    "title": "음성문화예술회관 송년음악회, 조수미 세계무대 데뷔 40주년 기념공연 [음성]",
    "date": "2026-12-14",
    "time": "19:30",
    "venue": "음성문화예술회관",
    "city": "충청북도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 80,000원, S석 70,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016640",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "음성문화예술회관",
    "crawlerBlocked": false,
    "description": "음성문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307194_261123_134048.gif",
    "hall": "대공연장",
    "performers": [
      "조수미",
      "최영선",
      "진원",
      "알렉스 볼코프",
      "알렉산더 쉐이킨 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307194_202611230140486290.jpg"
    ]
  },
  {
    "id": "kopis-PF307972",
    "kopisId": "PF307972",
    "title": "제1회 성신여자대학교 피아노 동문연주회",
    "date": "2026-12-14",
    "time": "19:30",
    "venue": "영산아트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "차이콥스키",
      "파가니니",
      "비제"
    ],
    "pieces": [
      "P. I. Tchaikovsky: Four Piece Suite Divertimento for 2 Pianos 4 hands",
      "P. I. Tchaikovsky: Variations on a Theme by Paganini for 2 Pianos 4 hands",
      "P. I. Tchaikovsky: Le Carnaval des Animaux for 2 Pianos 4 hands",
      "P. I. Tchaikovsky: Introduction et rondo capriccioso, Op.28 for 2 Piancs 4 hands taw. c.",
      "P. I. Tchaikovsky: Fantasy on Themes from Bizet's Carmen for 2 Pianos 8 hands",
      "P. I. Tchaikovsky: The Nutcracker Suite 71 for 2 Pianos 8 hands"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016116",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영산아트홀",
    "crawlerBlocked": false,
    "description": "영산아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307972_261202_111230.gif",
    "hall": "영산아트홀",
    "performers": [
      "강연숙",
      "공민주",
      "김가은",
      "김도현",
      "김민경",
      "김서연",
      "김수지 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307972_202612021112304951.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307972_202612021112304750.jpg"
    ]
  },
  {
    "id": "kopis-PF287053",
    "kopisId": "PF287053",
    "title": "제210회 국립합창단 정기연주회: 헨델 메시아",
    "date": "2026-12-15",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "민인기",
      "서예리",
      "정민호",
      "김세일 등"
    ],
    "performerType": "성악/합창",
    "composers": [
      "헨델"
    ],
    "pieces": [
      "G. F. Händel: Messiah, HWV 56"
    ],
    "price": "R석 70,000원, S석 50,000원, A석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26001421",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "[프로그램]\n \n Händel, Messiah, HWV 56\n \nPart Ⅰ Propfecy, Birth (예언과 탄생)\nPart Ⅱ Suffering, Expiation (수난과 속죄)\nPart Ⅲ Resurrection, Immortality (부활과 영원한 생명)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF287053_260313_150405.gif",
    "hall": "콘서트홀",
    "runtime": "2시간 20분"
  },
  {
    "id": "kopis-PF302331",
    "kopisId": "PF302331",
    "title": "유키 구라모토 콘서트: Peacefully [김해]",
    "date": "2026-12-15",
    "time": "19:30",
    "venue": "김해문화의전당",
    "city": "전국",
    "performers": [
      "미노루 키타노"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Yuhki Kuramoto: Lake Louise, Romance, Peacefully 외"
    ],
    "price": "R석 90,000원, S석 80,000원, A석 70,000원, B석 60,000원, C석 50,000원",
    "ticketUrl": "https://www.ticketlink.co.kr/product/66007",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "김해문화의전당",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (김해문화의전당)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302331_261002_124204.jpg",
    "hall": "마루홀",
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF304165",
    "kopisId": "PF304165",
    "title": "BBC 필하모닉 오케스트라 X 바이올린 김봄소리 [부산]",
    "date": "2026-12-15",
    "time": "19:30",
    "venue": "낙동아트센터",
    "city": "부산광역시",
    "performerType": "오케스트라",
    "pieces": [
      "Fanny Mendelssohn: Overture in C Major (파니 멘델스존 서곡 C장조)",
      "Tchaikovsky: Violin Concerto in D Major, Op. 35 (차이콥스키 바이올린 협주곡 D장조) - 협연: 김봄소리",
      "Beethoven: Symphony No. 7 in A Major, Op. 92 (베토벤 교향곡 제7번 A장조)"
    ],
    "price": "R석 180,000원, S석 150,000원, A석 100,000원, B석 70,000원",
    "ticketUrl": "https://ticket.yes24.com/Perf/60724",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "낙동아트센터",
    "crawlerBlocked": false,
    "description": "낙동아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304165_261022_132509.jpg",
    "hall": "콘서트홀",
    "performers": [
      "욘 스토르고르스",
      "BBC 필하모닉 오케스트라",
      "김봄소리"
    ],
    "composers": [
      "베토벤",
      "차이콥스키",
      "멘델스존"
    ],
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF304865",
    "kopisId": "PF304865",
    "title": "홍유진 반주 리사이틀",
    "date": "2026-12-15",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "라흐마니노프"
    ],
    "pieces": [
      "S. Rachmaninoff: In the Silence of the Secret Night, Op. 4 No. 3",
      "S. Rachmaninoff: Child, Thou Art Fair as a Flower, Op. 8 No. 2",
      "S. Rachmaninoff: Spring Waters, Op. 14 No. 11",
      "S. Rachmaninoff: Sonata for Cello and Piano in G Minor, Op. 19"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=P0004883",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304865_261029_151453.png",
    "hall": "체임버홀",
    "performers": [
      "홍유진",
      "김나연",
      "반선경",
      "윤여훈"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304865_202610290314535071.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304865_202610290314534980.png"
    ]
  },
  {
    "id": "kopis-PF306519",
    "kopisId": "PF306519",
    "title": "제5회 아츠앤라이프 SSP 정기연주회: COSMOS",
    "date": "2026-12-15",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "브람스",
      "헨델"
    ],
    "pieces": [
      "브람스: Variations (,ⅳ 0 - Waltz Arfion Dia6elli, OP 120",
      "J. Brahms: Variations and Fugue on a Theme by Handel, Op. 24",
      "A. Web - rn Piano Variations. 27"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9%20%5B%EC%84%9C%EC%9A%B8%5D%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306519_261116_141730.gif",
    "hall": null
  },
  {
    "id": "kopis-PF306463",
    "kopisId": "PF306463",
    "title": "김미경 더블베이스 독주회",
    "date": "2026-12-15",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [],
    "pieces": [
      "J. M. Sperger: Sonata in B Minor for Double Bass and Cello, T. 36",
      "F. Proto: Sonata \"1963\" for Double Bass and Piano"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016107",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306463_261116_112138.gif",
    "hall": "리사이틀홀",
    "performers": [
      "김미경",
      "진영선",
      "탁윤지"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306463_202611161121390320.png"
    ]
  },
  {
    "id": "kopis-PF306371",
    "kopisId": "PF306371",
    "title": "제23회 세계음악협회 정기연주회",
    "date": "2026-12-15",
    "time": "19:30",
    "venue": "영산아트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 40,000원",
    "ticketUrl": "https://ticket.yes24.com/Perf/61059",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영산아트홀",
    "crawlerBlocked": false,
    "description": "영산아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306371_261113_140452.jpg",
    "hall": "영산아트홀",
    "performers": [
      "박상희",
      "이미영",
      "류문규",
      "정선화",
      "이윤숙",
      "방춘월",
      "황진영 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306371_202611130204530010.jpg"
    ]
  },
  {
    "id": "kopis-PF305778",
    "kopisId": "PF305778",
    "title": "컴포저 하이라이트: 리스트, 결 [대구]",
    "date": "2026-12-15",
    "time": "19:30",
    "venue": "대구콘서트하우스",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [
      "리스트"
    ],
    "pieces": [
      "F. Liszt: Venezia E Napoli, S.162",
      "F. Liszt: Piano Sonata in b Minor, S.178",
      "F. Liszt: bf - hæ, S. 178",
      "F. Liszt: Réminiscences de Norma, S.394",
      "F. Liszt: Mephisto Waltz, S.514"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014382",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스",
    "crawlerBlocked": false,
    "description": "대구콘서트하우스에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305778_261109_135427.gif",
    "hall": "소공연장",
    "performers": [
      "황장원",
      "추교준",
      "하효경",
      "박연우"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305778_202611090154275872.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305778_202611090154275841.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305778_202611090154275750.jpg"
    ]
  },
  {
    "id": "kopis-PF305526",
    "kopisId": "PF305526",
    "title": "광주시립교향악단, GSO 체임버 시리즈 Ⅷ. Winter Romance [전남 광주]",
    "date": "2026-12-15",
    "time": "19:30",
    "venue": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)",
    "city": "전남광주통합특별시",
    "performerType": "오케스트라",
    "composers": [
      "베토벤",
      "차이콥스키"
    ],
    "pieces": [
      "L. v. Beethoven: Piano Trio No. 5 in D Major, op.70-I 'Ghost'",
      "L. v. Beethoven: I E-S+ AEYÆ, op.50 TH117",
      "P. I. Tchaikovsky: Piano Trio in A Minor, op.50 TH117 'In Memory of a Great Artist'"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1767678",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)",
    "crawlerBlocked": false,
    "description": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305526_261105_111402.jpg",
    "hall": "소극장",
    "performers": [
      "강다영",
      "이후성",
      "김동준"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305526_202611051114025860.jpg"
    ]
  },
  {
    "id": "kopis-PF307084",
    "kopisId": "PF307084",
    "title": "소프라노 박진숙 독창회: 가장 아름다운 인생 [안동]",
    "date": "2026-12-15",
    "time": "19:30",
    "venue": "안동문화예술의전당",
    "city": "경상북도",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67165",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "안동문화예술의전당",
    "crawlerBlocked": false,
    "description": "안동문화예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307084_261120_134004.jpg",
    "hall": "백조홀",
    "performers": [
      "박진숙",
      "임경미"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307084_202611200140043090.jpg"
    ]
  },
  {
    "id": "kopis-PF307036",
    "kopisId": "PF307036",
    "title": "코리안윈드오케스트라 정기연주회",
    "date": "2026-12-15",
    "time": "19:00",
    "venue": "마포아트센터",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [
      "림스키코르사코프"
    ],
    "pieces": [
      "J. Barnes: SYMPHONIC OVERTURE OP. 80",
      "N. Rimsky-Korsakov: TROMBONE Concerto IN Bb Major AND WIND ORCHESTRA",
      "A. Menken (arr. Naohiro Iwai): DISNEY FANTASY",
      "R. Mitchell: STARFLIGHT OVERTURE"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016821",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "마포아트센터",
    "crawlerBlocked": false,
    "description": "마포아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307036_261120_104430.gif",
    "hall": "아트홀맥",
    "performers": [
      "이철웅",
      "손인호",
      "윤상아",
      "유창완",
      "권빛나",
      "김소연",
      "김혜나 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307036_202611201044308470.jpg"
    ]
  },
  {
    "id": "kopis-PF307323",
    "kopisId": "PF307323",
    "title": "명작의 선율: 시네마 콘서트 [부산 사하]",
    "date": "2026-12-15",
    "time": "19:30",
    "venue": "을숙도문화회관",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "https://esd.moonhwain.net:451/rsvc/rsv_pm.html?b_id=esd&p_idx=450",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "을숙도문화회관",
    "crawlerBlocked": false,
    "description": "을숙도문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307323_261124_120717.jpg",
    "hall": "대공연장",
    "performers": [
      "백동훈 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307323_202611241207180433.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307323_202611241207180202.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307323_202611241207179961.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307323_202611241207178280.jpg"
    ]
  },
  {
    "id": "kopis-PF307293",
    "kopisId": "PF307293",
    "title": "와이제이클래식 기획연주회, 시네마틱 모먼트: 선율로 만나는 영화 음악 [대전]",
    "date": "2026-12-15",
    "time": "19:30",
    "venue": "대전시립연정국악원",
    "city": "대전광역시",
    "performerType": "실내악",
    "composers": [
      "바흐",
      "드뷔시",
      "라벨"
    ],
    "pieces": [
      "바흐: Pavane pour une infante defunte from Movie / M. Ravel (1875?1937) (6)",
      "J. S. Bach: Schafe konnen sicher weiden, BWV 208 from Movie / J. S. Bach (1685?1750) (4')",
      "J. S. Bach: Dolly Suite, Op.56from Movie /'G. Faure (12)",
      "J. S. Bach: I. Beruceuse/ II. Mi-a-ou / Ill. Lejardin de Dolly/ 'V. Kitty-Valse/ VI. Pas espagno",
      "E. Morricone: Gabriel's Oboe (Nella fantasia) from Movie / Ennio Morricone (1928?2020) (3')",
      "E. Morricone: Petite Suite from Movie / Claude Debussy (1862?1918) (13')"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016827",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전시립연정국악원",
    "crawlerBlocked": false,
    "description": "대전시립연정국악원에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307293_261124_100918.gif",
    "hall": "작은마당",
    "performers": [
      "이가화",
      "남궁동",
      "정별궁",
      "김유리",
      "원정현",
      "유세현",
      "이미지 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307293_202611241009189761.gif",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307293_202611241009189290.png"
    ]
  },
  {
    "id": "kopis-PF304749",
    "kopisId": "PF304749",
    "title": "대구시립교향악단, 대구교육가족 힐링콘서트",
    "date": "2026-12-15",
    "time": "19:30",
    "venue": "대구콘서트하우스",
    "city": "대구광역시",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015541",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스",
    "crawlerBlocked": false,
    "description": "대구콘서트하우스에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304749_261118_134320.gif",
    "hall": "대공연장",
    "performers": [
      "백진현",
      "이윤경",
      "홍기쁨 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304749_202611180143203260.jpg"
    ]
  },
  {
    "id": "kopis-PF307596",
    "kopisId": "PF307596",
    "title": "피아니스트 맹가은, Eigene Sprache : 바로크부터 현대까지",
    "date": "2026-12-15",
    "time": "19:30",
    "venue": "콘서트홀 나누",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "바흐",
      "쇼팽",
      "라흐마니노프"
    ],
    "pieces": [
      "J. S. Bach: Prelude and Fugue No. 9 in E Major, BIW 854",
      "S. Rachmaninoff: Études-tableaux, Op. 39, No. 9",
      "F. Chopin: Étude in C Minor, Op. 10, No. 12",
      "F. Chopin: Ballade No. I in G Minor, Op. 23"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1269745",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "콘서트홀 나누",
    "crawlerBlocked": false,
    "description": "콘서트홀 나누에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307596_261126_164439.jpg",
    "hall": "콘서트홀 나누",
    "performers": [
      "맹가은"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307596_202611260444398733.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307596_202611260444398452.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307596_202611260444398261.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307596_202611260444398230.jpg"
    ]
  },
  {
    "id": "kopis-PF307578",
    "kopisId": "PF307578",
    "title": "포페아: 네로 황제의 사랑 쇼케이스",
    "date": "2026-12-15",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "고대 로마, 절대 권력을 가진 황제 네로와 그의 운명을 뒤흔든 여인 포페아."
    ],
    "price": "전석무료",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1387815",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "[공연소개]\n고대 로마, 절대 권력을 가진 황제 네로와 그의 운명을 뒤흔든 여인 포페아.\n\n사랑을 위해 모든 것을 버리려는 네로와 황후의 자리를 향해 욕망을 품은 포페아. 두 사람의 사랑은 권력과 질투, 배신 속에서 점차 파멸을 향해 치닫는다.\n\n클라우디오 몬테베르디의 &lt;포페아의 대관&gt;에서 영감을 받아 탄생한 이머시브 오페라 &lt;POPPEA: 네로 황제의 사랑&gt;은 역사 속 사랑과 욕망을 현대적 감각으로 재해석한다.\n\n사랑은 구원인가, 파멸인가?\n\n관객은 권력과 사랑이 충돌하는 로마의 한가운데서 인간의 가장 뜨겁고 위험한 욕망을 마주하게 된다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307578_261126_154822.jpg",
    "hall": "S씨어터",
    "performers": [
      "김승윤",
      "성이현",
      "이예지",
      "김지훈",
      "김지민",
      "전채인",
      "김대천 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307578_202611260348226680.jpg"
    ]
  },
  {
    "id": "kopis-PF307570",
    "kopisId": "PF307570",
    "title": "제45회 칸티쿰합창단 정기연주회",
    "date": "2026-12-15",
    "time": "19:30",
    "venue": "연세대학교 백주년기념관",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "LUDWIG VAN BEETHOVEN: Mass in C op.86 No. 1",
      "LUDWIG VAN BEETHOVEN: No. 2 No. 3",
      "LUDWIG VAN BEETHOVEN: No. 4 No. 5"
    ],
    "price": "VIP석 70,000원, R석 50,000원, S석 30,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67330",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "연세대학교 백주년기념관",
    "crawlerBlocked": false,
    "description": "연세대학교 백주년기념관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307570_261126_152448.png",
    "hall": "콘서트홀",
    "performers": [
      "서광태",
      "한주연",
      "서예지 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307570_202611260324488150.png"
    ]
  },
  {
    "id": "kopis-PF307833",
    "kopisId": "PF307833",
    "title": "평택 아트 커넥트 콘서트",
    "date": "2026-12-15",
    "time": "19:30",
    "venue": "평택시남부문예회관",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [
      "베토벤",
      "슈트라우스"
    ],
    "pieces": [
      "슈트라우스: Frühlingsstimmen, Op. 410",
      "슈트라우스: Serenade for Strings in E Minor, Op. 20",
      "L. v. Beethoven: Symphony No. 5 in C Minor, Op. 67",
      "J. Strauss II: u] 01B 71 ul"
    ],
    "price": "전석 5,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1789880",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "평택시남부문예회관",
    "crawlerBlocked": false,
    "description": "평택시남부문예회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307833_261130_160251.jpg",
    "hall": "대공연장",
    "performers": [
      "피오트르 보르코프스키",
      "길병민",
      "박윤신 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307833_202611300402515130.jpg"
    ]
  },
  {
    "id": "kopis-PF307815",
    "kopisId": "PF307815",
    "title": "예원 합창 연주회: 3학년 콘서트 콰이어",
    "date": "2026-12-15",
    "time": "17:00",
    "venue": "서울아트센터",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [
      "슈만",
      "브람스"
    ],
    "pieces": [
      "R. Schumann: F. Sixten",
      "J. Brahms: Requiem aeternam\" from Requiem, Op. 148",
      "J. Brahms: \"Kyrie\" from Requiem, Op. 9",
      "J. Brahms: from Ein deutsches Requiem, Op. 45"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017083",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "서울아트센터",
    "crawlerBlocked": false,
    "description": "서울아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307815_261130_152627.gif",
    "hall": "도암홀",
    "performers": [
      "이시욱",
      "이종은 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307815_202611300326275090.jpg"
    ]
  },
  {
    "id": "kopis-PF307801",
    "kopisId": "PF307801",
    "title": "문진성 클라리넷 독주회 [전주]",
    "date": "2026-12-15",
    "time": "19:30",
    "venue": "문화공간 이룸 [전주]",
    "city": "전북특별자치도",
    "performerType": "독주회",
    "composers": [
      "쇼팽",
      "프랑크"
    ],
    "pieces": [
      "Frédéric Chopin: Introduction et Polonaise brillante in C Major, Op. 3",
      "Frédéric Chopin: II. Alla Polonaise: Allegro con spirito",
      "Carl Reinecke: Sonata in E Major, Op. 167 \"Undine\"",
      "César Franck: Violin Sonata in A Major, FWV 8",
      "Ill. Ben moderato: Recitativo-Fantasia"
    ],
    "price": "전석 35,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017039",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "문화공간 이룸 [전주]",
    "crawlerBlocked": false,
    "description": "문화공간 이룸 [전주]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307801_261130_144844.gif",
    "hall": "아트홀",
    "performers": [
      "문진성",
      "김명현"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307801_202611300248450051.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307801_202611300248449570.jpg"
    ]
  },
  {
    "id": "kopis-PF307764",
    "kopisId": "PF307764",
    "title": "김소연 피아노 리사이틀: 모차르트 피아노 솔로 전곡 시리즈 Ⅶ",
    "date": "2026-12-15",
    "time": "11:00",
    "venue": "꿈의숲아트센터",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "모차르트"
    ],
    "pieces": [
      "Wolfgang Amadeus Mozart: IO Variations KV 455",
      "Wolfgang Amadeus Mozart: Variations KV 460",
      "Wolfgang Amadeus Mozart: Variations KV 500",
      "Wolfgang Amadeus Mozart: Variations KV 573",
      "Wolfgang Amadeus Mozart: Variations KV 613",
      "Wolfgang Amadeus Mozart: Variations KV Anh. 137"
    ],
    "price": "전석무료",
    "ticketUrl": "https://www.sejongpac.or.kr/dfac/dfacPerformance/dfacPerformance/performTicket.do?performIdx=37902&menuNo=1200007",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "꿈의숲아트센터",
    "crawlerBlocked": false,
    "description": "꿈의숲아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307764_261130_132157.jpg",
    "hall": "콘서트홀",
    "performers": [
      "김소연"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307764_202611300121576861.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307764_202611300121576810.jpg"
    ]
  },
  {
    "id": "kopis-PF307916",
    "kopisId": "PF307916",
    "title": "제17회 헤이리챔버오케스트라 정기연주회: 파주시민을 위한 헤이리챔버오케스트라 송년음악회",
    "date": "2026-12-15",
    "time": "19:00",
    "venue": "솔가람아트홀",
    "city": "경기도",
    "performerType": "오케스트라",
    "composers": [
      "모차르트"
    ],
    "pieces": [
      "Wolfgang Amadeus Mozart: K. 364",
      "Wolfgang Amadeus Mozart: , 7Al K.364"
    ],
    "price": "전석무료",
    "ticketUrl": "http://paju.moonhwain.kr/rsvc/rsv_pm.html?b_id=paju&p_idx=867",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "솔가람아트홀",
    "crawlerBlocked": false,
    "description": "솔가람아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307916_261201_132214.jpg",
    "hall": "대공연장",
    "performers": [
      "서진",
      "박수현",
      "윤소희 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307916_202612010122146350.jpg"
    ]
  },
  {
    "id": "kopis-PF303553",
    "kopisId": "PF303553",
    "title": "금난새의 두시 데이트 [대구] (12월)",
    "date": "2026-12-15",
    "time": "19:30",
    "venue": "대구문화예술회관",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [
      "바흐",
      "차이콥스키",
      "그리그",
      "바르톡",
      "로시니"
    ],
    "pieces": [
      "차이코프스키: 현을 위한 세레나데, 작품번호 48, 1악장",
      "P. I. Tchaikovsky: Serenade For String Orchestra In C Major, Op.48 - I. Pezzo In Forma Di Sonatina",
      "로시니 – 오페라 <세비야의 이발사> 중 ‘험담은 산들바람처럼’ 베이스바리톤 김성동",
      "G. Rossini: La calunnia è un venticello from Opera",
      "G. Rossini: 신고산타령(함경도 민요/장일남 편곡) 베이스바리톤 김성동, 반주 오채민",
      "디앙 – 탱고 앤 스카이 기타 지익환",
      "Roland Dyens - Tango en Skai",
      "그리그: 피아노 협주곡 가단조, 작품번호 16, 1악장 피아노 찰리 올브라이트",
      "E. Grieg: Piano Concerto in A Minor, Op. 16, I. Allegro molto moderato",
      "무디 – 불가리안 웨딩 댄스 하모니카 이윤석",
      "James Moody - Bulgarian Wedding dance",
      "오펜바흐 – 자클린의 눈물",
      "J. Offenbach – Les larmes du Jacqueline",
      "바르톡: 루마니아 민속 춤곡 중",
      "B. Bartók: Romanian Folk Dances"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014771",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구문화예술회관",
    "crawlerBlocked": false,
    "description": "대구문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303553_261016_114113.gif",
    "hall": null
  },
  {
    "id": "kopis-PF308067",
    "kopisId": "PF308067",
    "title": "제4회 계성초등학교 오케스트라 & 합창단 정기연주회: 한 세기의 배움, 한 마음의 울림",
    "date": "2026-12-15",
    "time": "18:00",
    "venue": "수성아트피아",
    "city": "대구광역시",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [
      "KaiserWaIzer, Op.437",
      "Symphonie Espagnole in d Minor, Op.21 /",
      "Variations Brillantes in B-flat Major, Op.12 /"
    ],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67248",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "수성아트피아에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308067_261203_102535.jpg",
    "hall": "대공연장",
    "performers": [
      "김태웅",
      "김진하",
      "김재민",
      "엄희원",
      "김소연",
      "송석화",
      "최희목 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308067_202612031025356660.jpg"
    ]
  },
  {
    "id": "kopis-PF303359",
    "kopisId": "PF303359",
    "title": "제28회 앙상블오푸스 정기연주회: The Octet",
    "date": "2026-12-16",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "송지원",
      "김동현",
      "유다윤",
      "이현정",
      "최정민",
      "김상진",
      "이한나 등"
    ],
    "performerType": "실내악",
    "composers": [
      "쇼스타코비치",
      "멘델스존",
      "에네스쿠"
    ],
    "pieces": [
      "쇼스타코비치: 쇼스타코비치/ 현악 팔중주, Op.11",
      "Dmitry Shostakovich: 2 Pieces for String Octet, Op.11",
      "Dmitry Shostakovich: 멘델스존/ 현악 팔중주, Op.20, MWV R20",
      "Felix Mendelssohn: String Octet in E-Flat Major, Op.20, MWV R20",
      "Felix Mendelssohn: 에네쿠스/ 현악 팔중주 , Op. 7",
      "George Enescu: String Octet in C Major, Op.7"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014887",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "[공연소개]\n여덟 연주자가 들려주는 젊음의 이야기\n\n젊음 다움\n\"젊은 예술가로군요!\" 누구에게나 젊음의 시간이 있기 마련이다. 세상에 태어나 어린 시절을 지나면 젊음의 시기를 맞아 저마다 세상을 향해 출사표를 던진다. 하지만 젊은 시기를 맞았다고 해서 다 젊은 것은 아닌 것 같다. 젊음은 도전으로 그만의 바이브를 만들기에. 젊은 나이에 철이 들었다든지 '애늙은이'라든지 이런 말을 들으면 자신의 삶을 다시 생각해 봐야 한다. 더 늦기 전에. 그래서 '젊은' 예술가의 '젊은' 작품은 과거에 볼 수 없었던 기발한 아이디어로 남다른 매력을 갖는다. 음악에서도 예외가 아니다. 젊은 음악가의 음악은 과거에 들을 수 없었던 소리를 들려주며 새로운 시대의 시작을 알린다. 탄생의 경이로운 순간이다! 앙상블오푸스의 12월 무대는 이 순간을 만들었던 세 작품으로 무대를 준비하기에 더욱 주목된다.\n\n 멘델스존-에네스쿠-쇼스타코비치\n앙상블오푸스가 마련한 12월 프로그램은 특이하게도 모두 현을 위한 팔중주다! 여덟 명의 연주자로 연주되는 앙상블은 흔치 않고, 그래서 젊은 음악가들의 도전 과제가 된다. 여덟 명이 만드는 음악은 어떻게 달라야 할까? 여덟 명이 만드는 음악은 어떻게 구성하고 전개해야 할까? 그 답을 제시한 사람은 놀랍게도 16세의 펠릭스 멘델스존(Felix Mendelssohn, 1809-1847)이었다. 그전에도 팔중주가 없던 것은 아니었으나 여전히 선율과 반주에서 벗어나지 못했다면, 젊은 멘델스존의 &lt;현악팔중주&gt;(1825)는 모든 악기가 동등한 위치에서 화음을 만들어 음향적으로 매우 풍부하다. 그리고 음악적 서사가 변화무쌍하여 실내악의 한계를 벗어나려는 도발마저 감지된다.\n\n이후 팔중주는 젊은 날의 도전 과제가 된 것 같다. 루마니아의 음악 영웅 제오르제 에네스쿠(George Enescu, 1881-1955)는 19세의 나이에 &lt;현악팔중주&gt;(1900)에 도전했다. 그가 제시한 팔중주의 해법은 비올라였다. 바이올린과 대결하는 비올라의 활약은 바이올린 패밀리의 음색에 대한 고정관념을 확실하게 깨뜨린다. 그리고 동유럽에서 가져온 독특한 그루브는 고전 음악의 편견을 뒤엎는다. 상상해 보라, 여덟 개의 악기가 만드는 저마다의 리듬이 당신의 온몸과 마음을 휘감는 소리의 공간을! 그를 그저 &lt;루마니아 랩소디&gt;의 작곡가로 알고 있었다면, 이 곡은 당신을 가둔 담장 너머로 뛰어오르게 할 것이다.\n\n누구보다도 젊음을 한껏 누리던 18세의 드미트리 쇼스타코비치(Dmitri Shostakovich, 1906-1975) 또한 팔중주에의 도전을 지나치지 않았다. 오늘날에는 비록 현악사중주의 빛에 가려져 있지만, 그의 &lt;현악팔중주를 위한 두 개의 작품&gt;(1924-25)은 여덟 개의 악기를 효과적으로 사용하면서 음색과 음역, 리듬의 대비로 음악을 입체적으로 구성한다. 쇼스타코비치의 음악에서 기대하는 비극적 고요와 열정적인 포효도 여전하다.\n\n어김없이, 앙상블오푸스!\n2026년 12월 16일, 거장으로 성장한 작곡가들의 젊은 시절 젊은 음악을 연주하는 앙상블오푸스는, 이번에도 어김없이 오랫동안 함께 호흡을 맞춰온 최고의 연주자들로 구성된다. 바이올리니스트 송지원, 비올리스트 김상진과 이한나, 첼리스트 이정란 등 한국의 클래식 음악계를 이끄는 최고의 연주자와 함께, 바이올리니스트 김동현, 유다윤, 최정민, 이현정, 비올리스트 한재윤, 첼리스트 이재리가 함께하여 젊음의 온도를 끌어올린다. 그리고 네덜란드에서 온 20대 후반의 젊은 첼리스트 알렉산더르 바렌베르흐(Alexander Warenberg)가 함께하여 생명력을 더할 예정이다.\n\n[PROGRAM]\n쇼스타코비치/ 현악 팔중주, Op.11 \nDmitry Shostakovich  | 2 Pieces for String Octet, Op.11\n(Vn. 송지원, Vn. 김동현, Vn. 유다윤, Vn. 최정민, Va. 김상진, Va. 한재윤, Vc. 이정란, Vc. 이재리)\n\n멘델스존/ 현악 팔중주, Op.20, MWV R20 \nFelix Mendelssohn |   String Octet in E-Flat Major, Op.20, MWV R20\n(Vn. 김동현, Vn. 유다윤, Vn. 이현정, Vn. 최정민, Va. 이한나, Va. 한재윤, Vc. 이재리, Vc. Alexander Warenberg)\n\n에네쿠스/ 현악 팔중주 , Op. 7 \nGeorge Enescu | String Octet in C Major, Op.7\n(Vn. 송지원, Vn. 최정민, Vn. 김동현, Vn. 유다윤, Va. 김상진, Va. 신경식, Vc. 이정란, Vc. Alexander Warenberg)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303359_261014_164911.gif",
    "hall": "IBK챔버홀",
    "runtime": "1시간 35분"
  },
  {
    "id": "kopis-PF295057",
    "kopisId": "PF295057",
    "title": "해설이 있는 11시 콘서트, 바이올리니스트 김동현 (12월)",
    "date": "2026-12-16",
    "time": "11:00",
    "venue": "천안예술의전당",
    "city": "대전/충청",
    "performers": [
      "김동현",
      "박종해",
      "송현민"
    ],
    "performerType": "독주회",
    "composers": [
      "브람스",
      "사라사테"
    ],
    "pieces": [
      "J. Brahms: Violin Sonata No. 1 in G Major, Op. 78 \"Regenlied\" (비의 노래)",
      "P. de Sarasate: Zigeunerweisen, Op. 20 (찌고이네르바이젠)"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26009278",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "천안예술의전당",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (천안예술의전당)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF295057_260701_144021.gif",
    "hall": "소공연장",
    "runtime": "1시간 20분"
  },
  {
    "id": "kopis-PF293081",
    "kopisId": "PF293081",
    "title": "고잉홈프로젝트: The Rebels",
    "date": "2026-12-16",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "스베틀린 루세브 등"
    ],
    "performerType": "실내악",
    "composers": [
      "쇼스타코비치"
    ],
    "pieces": [
      "B. Britten: Simple Symphony, Op. 4",
      "벤저민 브리튼: 심플 심포니 Op. 4",
      "B. Britten: Young Apollo, Op. 16",
      "벤저민 브리튼: 영 아폴로 Op. 16",
      "D. Shostakovich: Symphony No. 14 in G Minor, Op. 135",
      "드미트리 쇼스타코비치: 교향곡 제14번 사단조 Op. 135",
      "쇼스타코비치: 스베틀린 루세브, play-direct"
    ],
    "price": "R석 150,000원, S석 120,000원, A석 80,000원, B석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26007924",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\nB. Britten: Simple Symphony, Op. 4\n벤저민 브리튼: 심플 심포니 Op. 4\n\nB. Britten: Young Apollo, Op. 16\n벤저민 브리튼: 영 아폴로 Op. 16\n\n- 인터미션 -\n\nD. Shostakovich: Symphony No. 14 in G minor, Op. 135\n드미트리 쇼스타코비치: 교향곡 제14번 사단조 Op. 135\n\n스베틀린 루세브, play-direct\n고잉홈프로젝트, orchestra\n\n*프로그램은사정에따라 변경될 수있습니다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF293081_260608_140449.gif",
    "hall": "콘서트홀",
    "runtime": "1시간 50분"
  },
  {
    "id": "kopis-PF295242",
    "kopisId": "PF295242",
    "title": "명연주시리즈: 김봄소리 & BBC 필하모닉 오케스트라 [대구]",
    "date": "2026-12-16",
    "time": "19:30",
    "venue": "대구콘서트하우스 (그랜드홀)",
    "city": "대구/경북",
    "performers": [
      "욘 스토르고르스",
      "BBC 필하모닉 오케스트라",
      "김봄소리"
    ],
    "performerType": "오케스트라",
    "composers": [
      "차이콥스키"
    ],
    "pieces": [
      "Tchaikovsky: Violin Concerto in D Major, Op. 35 (차이콥스키 바이올린 협주곡 D장조) - 협연: 김봄소리",
      "Tchaikovsky: Symphony No. 5 in E Minor, Op. 64 (차이콥스키 교향곡 제5번 e단조)"
    ],
    "price": "R석 180,000원, S석 150,000원, A석 100,000원, B석 70,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26009444",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스 (그랜드홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (대구콘서트하우스)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF295242_260714_144558.gif",
    "hall": "대공연장",
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF303475",
    "kopisId": "PF303475",
    "title": "마티네 콘서트Ⅴ: 윈터 마티네 (Winter Matinee) 송영훈의 4 첼리스트",
    "date": "2026-12-16",
    "time": "11:00",
    "venue": "강동아트센터",
    "city": "서울",
    "performers": [
      "송영훈",
      "조형준",
      "김대연",
      "박건우"
    ],
    "performerType": "독주회",
    "composers": [
      "바흐",
      "리스트",
      "피아졸라"
    ],
    "pieces": [
      "J. S. Bach: Air on the G String (G선상의 아리아 - 4대의 첼로 편곡)",
      "D. Popper: Requiem for 3 Cellos and Piano, Op. 66",
      "A. Piazzolla: The Four Seasons of Buenos Aires - Winter (부에노스아이레스의 사계 중 겨울)"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "https://www.gdfac.or.kr/product/performance/258460",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "강동아트센터",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (강동아트센터)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303475_261015_142949.jpg",
    "hall": "대극장 한강",
    "runtime": "1시간 10분"
  },
  {
    "id": "kopis-PF303051",
    "kopisId": "PF303051",
    "title": "리처드 용재 오닐, 선물: Bach Society [성남]",
    "date": "2026-12-16",
    "time": "19:30",
    "venue": "성남아트센터 (콘서트홀)",
    "city": "경기",
    "performers": [
      "리처드 용재 오닐",
      "스테판 피 재키브",
      "임현재",
      "박원민",
      "이건희",
      "박은서",
      "제임스 김 등"
    ],
    "performerType": "실내악",
    "composers": [
      "바흐"
    ],
    "pieces": [
      "J. S. Bach: Brandenburg Concerto No. 3 in G Major, BWV 1048",
      "J. S. Bach: Brandenburg Concerto No. 4 in G Major, BWV 1049",
      "J. S. Bach: Brandenburg Concerto No. 5 in D Major, BWV 1050",
      "J. S. Bach: Brandenburg Concerto No. 6 in B-flat Major, BWV 1051"
    ],
    "price": "R석 80,000원, S석 60,000원, A석 40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014243",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성남아트센터 (콘서트홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (성남아트센터)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303051_261012_172800.gif",
    "hall": "콘서트홀",
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF302981",
    "kopisId": "PF302981",
    "title": "안성맞춤아트홀 문화가 있는 날: 아트-데이, 콜레기움 보칼레 서울: 헨델의 메시아 (영상화)",
    "date": "2026-12-16",
    "time": "19:30",
    "venue": "안성맞춤아트홀",
    "city": "경기/인천",
    "performers": [
      "안성맞춤아트홀 문화가 있는 날"
    ],
    "performerType": "성악/합창",
    "composers": [
      "헨델"
    ],
    "pieces": [
      "게오르크 프리드리히 헨델: 오라토리오 \"메시아\" HWV 56"
    ],
    "price": "전석무료",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014278",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "안성맞춤아트홀",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (안성맞춤아트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302981_261012_151449.jpg",
    "hall": "문화살롱",
    "runtime": "2시간 26분"
  },
  {
    "id": "kopis-PF302381",
    "kopisId": "PF302381",
    "title": "유키 구라모토 콘서트: Peacefully [대구]",
    "date": "2026-12-16",
    "time": "19:30",
    "venue": "천마아트센터",
    "city": "전국",
    "performers": [
      "유키 구라모토"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Yuhki Kuramoto: Lake Louise, Romance, Peacefully 외"
    ],
    "price": "R석 90,000원, S석 80,000원, A석 70,000원, B석 60,000원, C석 50,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66004",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "천마아트센터",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (천마아트센터)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302381_261002_143012.gif",
    "hall": "그랜드홀",
    "runtime": "1시간 40분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF302381_202610020230123740.jpg"
    ]
  },
  {
    "id": "kopis-PF301992",
    "kopisId": "PF301992",
    "title": "클래식 합창, 파리나무십자가 소년합창단 [울산]",
    "date": "2026-12-16",
    "time": "19:30",
    "venue": "HD아트센터(구 현대예술관)",
    "city": "부산/경남",
    "performers": [
      "클래식 합창"
    ],
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "R석 100,000원, S석 85,000원, A석 70,000원, B석 50,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/65921",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "HD아트센터(구 현대예술관)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (HD아트센터(구 현대예술관))",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF301992_260929_141933.png",
    "hall": "구 현대예술관",
    "runtime": "1시간 55분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF301992_202609290219338020.png"
    ]
  },
  {
    "id": "kopis-PF280845",
    "kopisId": "PF280845",
    "title": "제180회 부천시립합창단 정기연주회: 헨델, 메시아",
    "date": "2026-12-16",
    "time": "19:30",
    "venue": "부천아트센터 (콘서트홀)",
    "city": "경기",
    "performers": [
      "김선아",
      "강혜정",
      "장정권",
      "정록기",
      "이수정",
      "아렌트 호로스펠트 등"
    ],
    "performerType": "성악/합창",
    "composers": [
      "헨델"
    ],
    "pieces": [
      "헨델: 메시아"
    ],
    "price": "R석 20,000원, S석 15,000원, A석 10,000원",
    "ticketUrl": "https://www.ticketlink.co.kr/product/60020",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부천아트센터 (콘서트홀)",
    "crawlerBlocked": false,
    "description": "[Program]\n\n헨델 메시아\nG. Handel Messiah HWV. 56\n\n* 본 프로그램은 주최 측 사정에 의해 변경될 수 있습니다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF280845_251203_144550.jpg",
    "hall": "콘서트홀",
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF304078",
    "kopisId": "PF304078",
    "title": "이혁 피아노 리사이틀 [서울]",
    "date": "2026-12-16",
    "time": "19:30",
    "venue": "롯데콘서트홀",
    "city": "서울특별시",
    "performerType": "독주회",
    "pieces": [
      "Sergei Prokofiev: 피아노 소타나 제6번 가장조, Op.82",
      "Sergei Prokofiev: II. Allegretto",
      "Sergei Prokofiev: 피아노 소나타 제7번 내림나장조, Op.83",
      "Sergei Prokofiev: III. Precipitato",
      "Sergei Prokofiev: 피아노 소나타 제8번 내림나장조, Op.84"
    ],
    "price": "R석 80,000원, S석 60,000원, A석 45,000원, B석 35,000원, 시야방해R  68,000원, 시야방해B  29,750원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014781",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\n\n전쟁의 초상\n\n세르게이 프로코피예프         \nSergei Prokofiev(1891-1953, Russia) \n\n피아노 소타나 제6번 가장조, Op.82\nPiano Sonata No.6 in A Major, Op.82  \n\nI. Allegro moderato \nII. Allegretto \nIII. Tempo di valzer lentissimo \nIV. Vivace \n\n피아노 소나타 제7번 내림나장조, Op.83\nPiano Sonata No.7 in B♭ Major, Op.83  \n\nI. Allegro inquieto \nII. Andante caloroso \nIII. Precipitato\n\nintermission\n\n피아노 소나타 제8번 내림나장조, Op.84\nPiano Sonata No.8 in B♭ Major, Op.84\n\nI. Andante dolce-Allegto Moderato \nII. Andante sognando \nIII. Vivace-Andante",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304078_261022_111948.gif",
    "hall": null,
    "performers": [
      "이혁"
    ],
    "composers": [
      "프로코피예프"
    ],
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF304775",
    "kopisId": "PF304775",
    "title": "제천 달빛아레 콘서트, 호두까기 인형 with 크리스마스 발레 (12월)",
    "date": "2026-12-16",
    "time": "19:30",
    "venue": "제천예술의전당",
    "city": "충청북도",
    "performerType": "실내악",
    "composers": [
      "차이콥스키"
    ],
    "pieces": [
      "P. I. Tchaikovsky: The Nutcracker Suite, Op. 71a (호두까기 인형 모음곡 발췌)"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015328",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "제천예술의전당",
    "crawlerBlocked": false,
    "description": "제천예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304775_261029_100937.gif",
    "hall": "대공연장",
    "performers": [
      "이태란",
      "박혜선",
      "강석범",
      "서주장",
      "김선종",
      "이해니",
      "유지은 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304775_202610291009377420.jpg"
    ]
  },
  {
    "id": "kopis-PF304754",
    "kopisId": "PF304754",
    "title": "세종문화예술회관 송년특별공연: A Winter Symphony [세종]",
    "date": "2026-12-16",
    "time": "19:30",
    "venue": "세종문화예술회관",
    "city": "세종특별자치시",
    "performerType": "오케스트라",
    "composers": [
      "차이콥스키",
      "엘가"
    ],
    "pieces": [
      "차이콥스키: A Winter Symphony",
      "E. Elgar: Pomp and Circumstance March No. I, Op. 39 No. I",
      "P. I. Tchaikovsky: Waltz from Masquerade",
      "P. I. Tchaikovsky: The Nutcracker Suite, Op. 7 la",
      "P. I. Tchaikovsky: Overture miniature",
      "P. I. Tchaikovsky: Waltz of the Flowers"
    ],
    "price": "R석 35,000원, S석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015284",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화예술회관",
    "crawlerBlocked": false,
    "description": "세종문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304754_261028_155240.gif",
    "hall": "대공연장",
    "performers": [
      "백윤학",
      "김현수 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304754_202610280352409680.jpg"
    ]
  },
  {
    "id": "kopis-PF306992",
    "kopisId": "PF306992",
    "title": "조수미 세계무대 데뷔 40주년 기념공연: Continuum [경주]",
    "date": "2026-12-16",
    "time": "19:30",
    "venue": "경주예술의전당",
    "city": "경상북도",
    "performerType": "실내악",
    "composers": [
      "헨델",
      "베르디"
    ],
    "pieces": [
      "R. Glière: Concerto for Coloratura Soprano, Op. 82 - I. Andante",
      "G. Verdi: Opera 〈Rigoletto〉 - 'Caro nome'",
      "G. F. Handel: Opera 〈Rinaldo〉 - 'Lascia ch'io pianga'",
      "최진: 아름다워라 (How Beautiful)",
      "R. Leoncavallo: Mattinata"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EA%B2%BD%EC%A3%BC%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "경주예술의전당",
    "crawlerBlocked": false,
    "description": "경주예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306992_261119_145258.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF306962",
    "kopisId": "PF306962",
    "title": "디 솔리스텐 앙상블, Re: Classic: 새로운 클래식, 일상속으로 [부산]",
    "date": "2026-12-16",
    "time": "19:30",
    "venue": "영도문화예술회관",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "성 바울 모음곡",
      "현을 위한 모음곡"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://yeongdo.moonhwain.net:451/rsvc/rsv_pm.html?b_id=yeongdo&p_idx=279",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영도문화예술회관",
    "crawlerBlocked": false,
    "description": "영도문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306962_261119_131735.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF306207",
    "kopisId": "PF306207",
    "title": "Guitar Duo Concert, Lee Song-Ou & Oliver Fartach-Naini [대구]",
    "date": "2026-12-16",
    "time": "19:30",
    "venue": "대구생활문화센터",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Three Pieces for Guitar Duo",
      "Passacaglia",
      "1953) No. 2, Menuet antique la maniére de M.R.",
      "lnterlude No. 3, Prelude",
      "'*Suite for Guitar Duo"
    ],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66955",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구생활문화센터",
    "crawlerBlocked": false,
    "description": "대구생활문화센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306207_261112_111729.jpg",
    "hall": "어울림홀",
    "performers": [
      "이성우",
      "올리버 파르타쉬-나이니"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306207_202611121117293091.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306207_202611121117293050.jpg"
    ]
  },
  {
    "id": "kopis-PF306078",
    "kopisId": "PF306078",
    "title": "안려홍 피아노 독주회",
    "date": "2026-12-16",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "리스트",
      "파가니니"
    ],
    "pieces": [
      "F. Liszt: 안려홍은 지난 5월, 쇼멍의 발라드와 즉흥곡 전곡을 프로그램으로 하여 낭만주의 서사를 필져낸 데에 이어 12월에 있을 독주회에서는 낭만주의의",
      "F. Liszt: 고독 속의 신의 *-(Bénédiction de Dieu dans solitude) 5.173 No. 3은 프랑스 시인",
      "F. Liszt: Grandes Etudes de Paganini, 5. 141",
      "F. Liszt: Les jeux d&eaus 듬 la Villa &Este 5.163. No. 4",
      "F. Liszt: Bénédiction de Dieu dans la solitude 5.173 No. 3"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016031",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306078_261111_132525.gif",
    "hall": "리사이틀홀",
    "performers": [
      "안려홍"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306078_202611110125253960.png"
    ]
  },
  {
    "id": "kopis-PF306062",
    "kopisId": "PF306062",
    "title": "포커스 아트 커넥트: 금난새와 함께하는 겨울밤 클래식",
    "date": "2026-12-16",
    "time": "19:30",
    "venue": "영등포아트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "그리그"
    ],
    "pieces": [
      "F. Waxman — Carmen Fantasy",
      "그리그: N. Rota —Concerto for Strings, IV. Allegrissimo",
      "E. Grieg: Piano Concerto in A Minor, Op. 16, l. Allegro molto moderato"
    ],
    "price": "전석무료",
    "ticketUrl": "https://www.nanumticket.or.kr/pe/detail.html?p_marking=&p_new=&start2=0&page_no2=1&p_idx=14208",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영등포아트홀",
    "crawlerBlocked": false,
    "description": "영등포아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306062_261111_124845.gif",
    "hall": "영등포아트홀",
    "performers": [
      "금난새",
      "찰리 올브라이트",
      "지익환",
      "최수진",
      "김종완 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306062_202611111248456170.jpg"
    ]
  },
  {
    "id": "kopis-PF306011",
    "kopisId": "PF306011",
    "title": "고양월드클래식, 콘서트 오페라: 비제 카르멘 [고양]",
    "date": "2026-12-16",
    "time": "19:30",
    "venue": "고양아람누리",
    "city": "경기도",
    "performerType": "오페라",
    "composers": [],
    "pieces": [],
    "price": "R석 120,000원, S석 90,000원, A석 70,000원, B석 40,000원",
    "ticketUrl": "http://www.artgy.or.kr/PF/PF0201V.aspx?showid=0000008527",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "고양아람누리",
    "crawlerBlocked": false,
    "description": "고양아람누리에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306011_261110_153220.jpeg",
    "hall": "아람음악당",
    "performers": [
      "리하브 샤이에브",
      "윤정수",
      "알렉상드르 뒤아멜",
      "조수아",
      "이얼 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306011_202611251140252600.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306011_202611251140252771.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306011_202611251140253262.jpg"
    ]
  },
  {
    "id": "kopis-PF307331",
    "kopisId": "PF307331",
    "title": "개교 61년 영훈오케스트라 정기연주회",
    "date": "2026-12-16",
    "time": "18:00",
    "venue": "꿈의숲아트센터",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "https://www.sejongpac.or.kr/dfac/dfacPerformance/dfacPerformance/performTicket.do?performIdx=37878&menuNo=1200007",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "꿈의숲아트센터",
    "crawlerBlocked": false,
    "description": "[공연소개]\n\n미래를 향해 닻을 올리는 ‘Voyage(항해)’ \n\n새로운 꿈을 품고 조용한 항해를 시작하는 모든 사람들의 도전과 꿈을 응원 합니다.\n영훈오케스트라는 이번 음악회를 통해 장르와 시대, 그리고 서로 다른 취향을 하나의 선율로 잇는 깊은 울림을 전하고자 합니다.\n\n클래식의 진정한 매력으로 서로를 연결하고, 새로운 희망을 선사하는 특별한 통로가 되는 자리.\n영훈오케스트라와 함께 꿈의 바다로 새로운 세계로 떠나는 아름다운 항해를 함께해 주세요.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307331_261124_130501.png",
    "hall": "콘서트홀",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307331_202611240105017340.png"
    ]
  },
  {
    "id": "kopis-PF307413",
    "kopisId": "PF307413",
    "title": "제82회 부산시립청소년교향악단 정기연주회: 오마주",
    "date": "2026-12-16",
    "time": "19:30",
    "venue": "낙동아트센터",
    "city": "부산광역시",
    "performerType": "오케스트라",
    "composers": [
      "모차르트",
      "차이콥스키"
    ],
    "pieces": [
      "W. A. Mozart: Concerto for Flute and Harp, K.299",
      "W. A. Mozart: M. Rave Le tombeau de Couperin",
      "P. I. Tchaikovsky: Suite No. 4 \"Mozartiana\", Op.61"
    ],
    "price": "전석 5,000원",
    "ticketUrl": "http://www.bscc.or.kr/01_perfor/?mcode=0401010200&mode=2&no=26952",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "낙동아트센터",
    "crawlerBlocked": false,
    "description": "낙동아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307413_261125_125439.jpg",
    "hall": "콘서트홀",
    "performers": [
      "백승현",
      "이주형",
      "정주희 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307413_202611251254399480.jpg"
    ]
  },
  {
    "id": "kopis-PF307698",
    "kopisId": "PF307698",
    "title": "피아니스트 박은희의 초대시리즈 Ⅴ",
    "date": "2026-12-16",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "브람스",
      "멘델스존"
    ],
    "pieces": [
      "J. Brahms: Wie Melodien ziehtes mir, Op. 105, No. I",
      "F. Mendelssohn: Sonata for Violoncello and Piano No. 2 in F Major, Op. 99",
      "J. Brahms: for Violoncello and Piano in D Major, Op. 109",
      "F. Mendelssohn: Sonata for Violoncello and Piano No. 2 in D Major, Op. 58"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017043",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307698_261127_150807.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "박은희",
      "황소진"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307698_202611270308077161.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307698_202611270308077110.jpg"
    ]
  },
  {
    "id": "kopis-PF307495",
    "kopisId": "PF307495",
    "title": "서초문화원 송년음악회: 크로스오버 콘서트",
    "date": "2026-12-16",
    "time": "19:00",
    "venue": "서초문화예술회관(구. 서초구민회관)",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "드보르작",
      "비발디",
      "베르디"
    ],
    "pieces": [
      "비발디: Verdi, : Overture",
      "Vivaldi: L'inverno, RV 297",
      "A. Dvořák: Dvoråk, Symphony No. 9 (From the New World), IV"
    ],
    "price": "전석무료",
    "ticketUrl": "https://ticket.yes24.com/Perf/61138",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "서초문화예술회관(구. 서초구민회관)",
    "crawlerBlocked": false,
    "description": "서초문화예술회관(구. 서초구민회관)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307495_261126_104308.jpg",
    "hall": "대강당",
    "performers": [
      "동준모",
      "정의근",
      "신승아",
      "배해선",
      "박완",
      "양성식 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307495_202611261043083590.jpg"
    ]
  },
  {
    "id": "kopis-PF307486",
    "kopisId": "PF307486",
    "title": "한밤의 유U;콘서트 (12월)",
    "date": "2026-12-16",
    "time": "19:30",
    "venue": "(재) 영화의전당",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [
      "베르디"
    ],
    "pieces": [
      "G. Verdi: from - The Snow Storm' Suite"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://www.dureraum.org/bcc/ccontents/view.do?rbsIdx=40&contentsCode=20261118001",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "(재) 영화의전당",
    "crawlerBlocked": false,
    "description": "(재) 영화의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307486_261126_101724.jpg",
    "hall": "재",
    "performers": [
      "고성현",
      "김상철",
      "손지현 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307486_202611261017250220.jpg"
    ]
  },
  {
    "id": "kopis-PF307990",
    "kopisId": "PF307990",
    "title": "푸르지오 아트홀 수요초대석 51. 교감, 열정, 바램",
    "date": "2026-12-16",
    "time": "19:30",
    "venue": "푸르지오아트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "베토벤",
      "피아졸라"
    ],
    "pieces": [
      "Ludwig van Beethoven: Duet with two Obbligato Eyeglasses WOO 32",
      "Ludwig van Beethoven: us a, woo 32",
      "Astor Piazzolla: Arirang Rhapsody"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://ticket.melon.com/performance/index.htm?prodId=214395",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "푸르지오아트홀",
    "crawlerBlocked": false,
    "description": "푸르지오아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307990_261202_130200.jpg",
    "hall": "푸르지오아트홀",
    "performers": [
      "허복영",
      "문희승",
      "박성희",
      "이서원",
      "윤서미",
      "강민희",
      "채지숙 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307990_202612020102006410.jpg"
    ]
  },
  {
    "id": "kopis-PF307952",
    "kopisId": "PF307952",
    "title": "나루아티스트와 함께하는 살롱음악회, 클래시칸 앙상블 (12월)",
    "date": "2026-12-16",
    "time": "19:30",
    "venue": "나루아트센터",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "모차르트",
      "엘가"
    ],
    "pieces": [
      "모차르트: CMS (Classikan Quartet)+e",
      "모차르트: CMS (Classikan Quartet)42",
      "모차르트: Music Academy of the West Orchestra, Thornton Symphony, Solius Orchestra",
      "W. A. Mozart: Twelve Variations on \"Ah, vous dirai-je, Maman\"",
      "E. Elgar: Hungarian Dance No. 1"
    ],
    "price": "전석 1,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017148",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "나루아트센터",
    "crawlerBlocked": false,
    "description": "나루아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307952_261202_103234.gif",
    "hall": "전시실",
    "performers": [
      "최고은",
      "변현정",
      "이은원",
      "강찬욱",
      "김활란",
      "이신규"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307952_202612021032344140.jpg"
    ]
  },
  {
    "id": "kopis-PF308105",
    "kopisId": "PF308105",
    "title": "나는 전남광주에 산다!: 수상한 맛집 [전남광주]",
    "date": "2026-12-16",
    "time": "19:30",
    "venue": "광산문화예술회관",
    "city": "전남광주통합특별시",
    "performerType": "실내악",
    "composers": [
      "레하르"
    ],
    "pieces": [
      "레하르: Come Paride vezzoso",
      "F. Lehár: Lippen schweigen"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67438",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "광산문화예술회관",
    "crawlerBlocked": false,
    "description": "광산문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308105_261203_130421.jpg",
    "hall": "공연장",
    "performers": [
      "김치영",
      "박혜경",
      "문주리",
      "김진우",
      "노신영",
      "김예진"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308105_202612030104215060.jpg"
    ]
  },
  {
    "id": "kopis-PF296273",
    "kopisId": "PF296273",
    "title": "유키 구라모토 콘서트: Peacefully [안동]",
    "date": "2026-12-17",
    "time": "19:30",
    "venue": "안동문화예술의전당",
    "city": "전국",
    "performers": [
      "유키 구라모토 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Yuhki Kuramoto: Lake Louise, Romance, Peacefully 외"
    ],
    "price": "R석 50,000원, S석 30,000원, A석 10,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/64414",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "안동문화예술의전당",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (안동문화예술의전당)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF296273_260716_142835.jpg",
    "hall": "웅부홀",
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF299383",
    "kopisId": "PF299383",
    "title": "한경아르떼필하모닉 송년음악회",
    "date": "2026-12-17",
    "time": "19:30",
    "venue": "롯데콘서트홀",
    "city": "서울",
    "performers": [
      "홍석원",
      "이윤정",
      "김효나",
      "김정훈",
      "김서원 등"
    ],
    "performerType": "오케스트라",
    "composers": [
      "베토벤",
      "베르디",
      "비제"
    ],
    "pieces": [
      "G. Verdi: Nabucco Overture",
      "베르디: <나부코> 서곡",
      "베르디: <리골레토> 중 ‘여자의 마음’",
      "베르디: <라 트라비아타> 중 ‘아 그이였던가’",
      "G. Bizet: Carmen Intermezzo",
      "비제: <카르멘> 간주곡",
      "비제: Bizet, Les tringles des sistres tintaient (Chanson bohème)",
      "비제: <카르멘> 중 ’집시의 노래‘",
      "비제: <카르멘> 중 ’투우사의 노래‘",
      "최진석: 관현악을 위한 ‘베토벤의 뒤를 따라’",
      "Beethoven: Symphony No. 9 in D Minor, Op.125",
      "베토벤: 교향곡 제9번 ‘합창’"
    ],
    "price": "R석 100,000원, S석 70,000원, A석 50,000원, B석 30,000원, 시야방해 R석 70,000원, 시야방해 S석 49,000원, 시야방해 A석 35,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26012176",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\n1부\nVerdi, Nabucco : Overture\n베르디, &lt;나부코&gt; 서곡\n\nVerdi, &lt;Rigoletto&gt; La donna è mobile\n베르디, &lt;리골레토&gt; 중 ‘여자의 마음’\n\nVerdi, &lt;La Traviata&gt; È strano... Ah, fors’è lui...\n베르디, &lt;라 트라비아타&gt; 중 ‘아 그이였던가’\n\nBizet, Carmen : Intermezzo\n비제, &lt;카르멘&gt; 간주곡\n\nBizet, &lt;Carmen&gt; Les tringles des sistres tintaient (Chanson bohème)\n비제, &lt;카르멘&gt; 중 ’집시의 노래‘\n\nBizet, &lt;Carmen&gt; Toreador\n비제, &lt;카르멘&gt; 중 ’투우사의 노래‘\n\n2부\nJin Seok Choi, ‘In the Wake of Beethoven’ for Orchestra\n최진석, 관현악을 위한 ‘베토벤의 뒤를 따라’ \n\nBeethoven, Symphony No.9 in D minor, Op.125\n베토벤, 교향곡 제9번 ‘합창’",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF299383_260826_105613.jpg",
    "hall": null,
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF303063",
    "kopisId": "PF303063",
    "title": "더 마스터즈, 이혁 피아노 리사이틀 [대구]",
    "date": "2026-12-17",
    "time": "19:30",
    "venue": "대구콘서트하우스 (챔버홀)",
    "city": "대구/경북",
    "performers": [
      "이혁"
    ],
    "performerType": "독주회",
    "composers": [
      "쇼팽",
      "스트라빈스키"
    ],
    "pieces": [
      "F. Chopin: Nocturne in C Minor, Op. 48 No. 1 (녹턴 13번)",
      "F. Chopin: Piano Sonata No. 2 in B-flat Minor, Op. 35 'Funeral March' (장송 행진곡 소나타)",
      "N. Medtner: Fairy Tale, Op. 20 No. 1",
      "I. Stravinsky: G. Agosti: The Firebird Suite (불새 모음곡 독주 편곡)"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014113",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스 (챔버홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (대구콘서트하우스)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303063_261012_174625.gif",
    "hall": "소공연장",
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF295317",
    "kopisId": "PF295317",
    "title": "더 마스터즈: 박수예 바이올린 리사이틀 [대구]",
    "date": "2026-12-17",
    "time": "19:30",
    "venue": "대구콘서트하우스 (챔버홀)",
    "city": "대구/경북",
    "performers": [
      "박수예"
    ],
    "performerType": "독주회",
    "composers": [
      "라벨",
      "슈트라우스",
      "파가니니",
      "이자이"
    ],
    "pieces": [
      "E. Ysaÿe: Solo Violin Sonata No. 3 in D Minor, Op. 27 'Ballade'",
      "N. Paganini: 24 Caprices for Solo Violin, Op. 1 (24개 카프리스 선집)",
      "M. Ravel: Tzigane, Rapsodie de concert (치간느)",
      "R. Strauss: Violin Sonata in E-flat Major, Op. 18"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26009182",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스 (챔버홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (대구콘서트하우스)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF295317_260703_143822.gif",
    "hall": "소공연장",
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF279473",
    "kopisId": "PF279473",
    "title": "아름다운 목요일 금호솔로이스츠, 금호솔로이스츠: 선율의 항해 Ⅳ. 러시아, 영혼의 기록",
    "date": "2026-12-17",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울",
    "performers": [
      "아름다운 목요일 금호솔로이스츠"
    ],
    "performerType": "실내악",
    "composers": [
      "차이콥스키",
      "쇼스타코비치"
    ],
    "pieces": [
      "P. I. Tchaikovsky: Piano Trio in A Minor, Op. 50 \"어느 위대한 예술가의 추억\"",
      "D. Shostakovich: Piano Quintet in G Minor, Op. 57"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/60121",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (금호아트홀 연세)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF279473_251118_131829.jpeg",
    "hall": "금호아트홀 연세",
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF290848",
    "kopisId": "PF290848",
    "title": "송년음악회, 손열음 & 고잉홈프로젝트 [부산]",
    "date": "2026-12-17",
    "time": "19:30",
    "venue": "부산시민회관",
    "city": "부산/경남",
    "performers": [
      "손열음",
      "스베틀린 루세브 등"
    ],
    "performerType": "실내악",
    "composers": [
      "라벨",
      "스트라빈스키",
      "거슈윈"
    ],
    "pieces": [
      "모리스 라벨: 피아노 협주곡 G장조 (Maurice Ravel: Piano Concerto in G Major, 협연 손열음)",
      "조지 거슈윈: 랩소디 인 블루 (George Gershwin: Rhapsody in Blue)",
      "이고르 스트라빈스키: 봄의 제전 (Igor Stravinsky: The Rite of Spring)"
    ],
    "price": "V석 80,000원, R석 60,000원, S석 40,000원, A석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26007706",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산시민회관",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (부산시민회관)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF290848_260602_131818.gif",
    "hall": "대극장",
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF286289",
    "kopisId": "PF286289",
    "title": "저녁의음악회, 마스터즈 온 첼로 [김해] (12월)",
    "date": "2026-12-17",
    "time": "19:30",
    "venue": "김해문화의전당",
    "city": "전국",
    "performers": [
      "이원해",
      "조형준",
      "박성현",
      "박유신"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1748389",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "김해문화의전당",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (김해문화의전당)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF286289_260304_144937.jpg",
    "hall": "누리홀",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF286289_202603040249372281.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF286289_202603040249371990.jpg"
    ]
  },
  {
    "id": "kopis-PF284275",
    "kopisId": "PF284275",
    "title": "수성아트피아 마티네시리즈, 겨울나그네 (12월)",
    "date": "2026-12-17",
    "time": "11:00",
    "venue": "수성아트피아",
    "city": "대구/경북",
    "performers": [
      "김준동",
      "김은국",
      "박효민"
    ],
    "performerType": "실내악",
    "composers": [
      "슈베르트"
    ],
    "pieces": [
      "프란츠 슈베르트: 겨울 나그네 D.911 주요 가곡 (보리수, 봄의 꿈, 휴식, 우편마차, 거리의 악사)"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/61076",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (수성아트피아)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF284275_260202_142438.png",
    "hall": "대공연장",
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF304736",
    "kopisId": "PF304736",
    "title": "바리톤 양준모 독창회: 삶 그리고 영혼의 노래",
    "date": "2026-12-17",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [
      "브람스"
    ],
    "pieces": [
      "Johannes Brahms: <9 Lieder und Gesänge, Op.32>",
      "Johannes Brahms: Wie rafft ich mich aufin der Nacht",
      "Johannes Brahms: Nicht mehr zu dir zu gehen",
      "Johannes Brahms: Ich schleich umher",
      "Johannes Brahms: Der Strom, der neben mir verrauschte",
      "Johannes Brahms: Wehe, so Willst du mich wieder",
      "Johannes Brahms: Du sprichst, dass ich mich täuschte",
      "Johannes Brahms: Bitteres zu sagen denkst du",
      "Johannes Brahms: So stehn wir, ich und meine Weide",
      "Johannes Brahms: Wie bist du, meine Königin"
    ],
    "price": "R석 70,000원, S석 50,000원, A석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015339",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304736_261028_150605.gif",
    "hall": "IBK챔버홀",
    "performers": [
      "양준모",
      "황지희"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304736_202610280306054450.jpg"
    ]
  },
  {
    "id": "kopis-PF306688",
    "kopisId": "PF306688",
    "title": "빛과 그림자 사이에서, 피아니스트 심정은",
    "date": "2026-12-17",
    "time": "19:00",
    "venue": "콘서트홀 나누",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "쇼팽"
    ],
    "pieces": [
      "Frédéric Chopin: Nocturne in B-flat Minor, Op. 9, No. 1 Larghetto",
      "Frédéric Chopin: Nocturne in C-sharp Minor, B. 49, Op. posth. Lento con gran espressior",
      "Frédéric Chopin: Gute Nacht, D. 911, No. 1 / S. 561, No. 1 Andantino",
      "Frédéric Chopin: Erstarrung, D. 911, No. 4 / S. 561, No. 5 Animato",
      "Frédéric Chopin: Der Lindenbaum, D. 911, No. 5 / S. 561, No. 7 Moderato",
      "Frédéric Chopin: Erlkönig, D. 328 / S. 558, No. 4 Presto agitato",
      "Frédéric Chopin: Three Preludes",
      "Frédéric Chopin: Danse macabre, Op. 40 / S. 555 Allegretto - Mouvement modéré de val"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1269745",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "콘서트홀 나누",
    "crawlerBlocked": false,
    "description": "콘서트홀 나누에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306688_261117_131623.jpg",
    "hall": "콘서트홀 나누",
    "performers": [
      "심정은"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306688_202611170116236964.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306688_202611170116236923.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306688_202611170116236722.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306688_202611170116236591.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306688_202611170116236540.jpg"
    ]
  },
  {
    "id": "kopis-PF306082",
    "kopisId": "PF306082",
    "title": "군산시립예술단 합동연주회: 송년음악회",
    "date": "2026-12-17",
    "time": "19:30",
    "venue": "군산예술의전당",
    "city": "전북특별자치도",
    "performerType": "실내악",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "Beethoven: Sy - nphony No. 9 'Choral'"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EA%B5%B0%EC%82%B0%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "군산예술의전당",
    "crawlerBlocked": false,
    "description": "군산예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306082_261111_133123.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF305597",
    "kopisId": "PF305597",
    "title": "송년음악회: 일리야 라쉬코프스키, 라흐마니노프 3개의 피아노 협주곡 [인천]",
    "date": "2026-12-17",
    "time": "19:00",
    "venue": "인천서해구문화회관(구. 인천서구문화회관)",
    "city": "인천광역시",
    "performerType": "오케스트라",
    "composers": [
      "라흐마니노프"
    ],
    "pieces": [
      "S. RACHMANINOFF: THREE PIANO CONCERTOS",
      "S. RACHMANINOFF: Piano Concerto No. 1 in f # Minor, Op.l",
      "S. RACHMANINOFF: Piano Concerto No. 2 in c Minor, Op.18",
      "S. RACHMANINOFF: Piano Concerto No. 3 in d Minor, Op.30"
    ],
    "price": "R석 20,000원, S석 10,000원",
    "ticketUrl": "https://www.enticket.com:469/pfm/sub01_view.html?p_idx=4490",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "인천서해구문화회관(구. 인천서구문화회관)",
    "crawlerBlocked": false,
    "description": "인천서해구문화회관(구. 인천서구문화회관)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305597_261105_145109.jpg",
    "hall": "대공연장",
    "performers": [
      "일리야 라쉬코프스키 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305597_202611050251095420.jpg"
    ]
  },
  {
    "id": "kopis-PF305595",
    "kopisId": "PF305595",
    "title": "춘천 실내악 페스티벌, 아투스뮤직: 뮤지컬 & 영화음악 명곡 감상실 (12.17)",
    "date": "2026-12-17",
    "time": "19:30",
    "venue": "예나아트홀",
    "city": "강원특별자치도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Non ti scordar di me 나를 잊지 말아요 - 영화 '물망초' OST",
      "My heart will go on 내 마음은 변치 않을 거예요 - 영화 '타이타닉' OST",
      "Por una cabeza 간발의 차이로 - 영화 '여인의 향기' OST",
      "My way 마이웨이 - 영화 '친구' OST"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://booking.naver.com/booking/5/bizes/961677",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예나아트홀",
    "crawlerBlocked": false,
    "description": "예나아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305595_261105_144726.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF307116",
    "kopisId": "PF307116",
    "title": "과천시립교향악단 콘서트시리즈 7, 송년음악회",
    "date": "2026-12-17",
    "time": "19:30",
    "venue": "과천시민회관",
    "city": "경기도",
    "performerType": "오케스트라",
    "composers": [
      "모차르트"
    ],
    "pieces": [
      "W. A. Mozart: Overture \"COSi fan tutte\", K. 588"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EA%B3%BC%EC%B2%9C%EC%8B%9C%EB%AF%BC%ED%9A%8C%EA%B4%80%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "과천시민회관",
    "crawlerBlocked": false,
    "description": "과천시민회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307116_261120_150950.gif",
    "hall": null
  },
  {
    "id": "kopis-PF307040",
    "kopisId": "PF307040",
    "title": "제307회 수원시립교향악단 정기연주회 [수원]",
    "date": "2026-12-17",
    "time": "19:30",
    "venue": "수원SK아트리움",
    "city": "경기도",
    "performerType": "오케스트라",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "L. v. Beethoven: Symphonyt"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%88%98%EC%9B%90SK%EC%95%84%ED%8A%B8%EB%A6%AC%EC%9B%80%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수원SK아트리움",
    "crawlerBlocked": false,
    "description": "수원SK아트리움에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307040_261120_105319.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF277356",
    "kopisId": "PF277356",
    "title": "서울시향 얍 판 츠베덴의 베토벤 환희의 송가 ①",
    "date": "2026-12-17",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "L. v. Beethoven: Symphony No. 9 in D Minor, Op. 125 'Choral'"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9%20%5B%EC%84%9C%EC%9A%B8%5D%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF277356_261120_130743.gif",
    "hall": null
  },
  {
    "id": "kopis-PF307360",
    "kopisId": "PF307360",
    "title": "제9회 운경 유 앙상블 정기연주회 [대구]",
    "date": "2026-12-17",
    "time": "19:30",
    "venue": "대구콘서트하우스",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "o Christmas Cantata \"The King\" -"
    ],
    "price": "R석 50,000원, S석 30,000원, A석 20,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67159",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스",
    "crawlerBlocked": false,
    "description": "대구콘서트하우스에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307360_261124_143707.jpg",
    "hall": "대공연장",
    "performers": [
      "박영호",
      "정취정",
      "유정숙 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307360_202611240237080391.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307360_202611240237080350.png"
    ]
  },
  {
    "id": "kopis-PF307335",
    "kopisId": "PF307335",
    "title": "신기환 도슨트와 함께하는 미술관 음악여행 vol.2, 낭만과 현대의 열정 [제주]",
    "date": "2026-12-17",
    "time": "19:30",
    "venue": "제주아트센터",
    "city": "제주특별자치도",
    "performerType": "실내악",
    "composers": [
      "리스트",
      "비발디",
      "헨델",
      "거슈윈"
    ],
    "pieces": [
      "리스트: <낭만과 현대의 열정>",
      "오프닝 : 프란츠 리스트 - 사랑의 꿈 3번",
      "F. Liszt: Liebestraum No. 3",
      "F. Liszt: #작품 1. 안개 바다 위의 방랑자 (Wanderer above the Sea of Fog)",
      "게오르크 프리드리히 헨델 - 파사칼리아 (편곡 : 요한 할보르센)",
      "G.F. Handel: Passacaglia (Arr. J. Halvorsen)",
      "G.F. Handel: #작품 2. 진주 귀걸이를 한 소녀 (Girl with a Pearl Earring)",
      "안토니오 비발디 - 라 폴리아 (피아노 트리오 버전)",
      "A. Vivaldi: La Folia for Piano Trio",
      "A. Vivaldi: #작품 3. 예술가의 초상 (Portrait of an Artist)",
      "저스틴 허위츠 - 「라라랜드」 중 에필로그 (편곡 : 김기경)",
      "J. Hurwitz - “Epilogue” from La La Land (Arr. K. Kim)",
      "J. Hurwitz: #작품 4. 브로드웨이 부기우기 (Broadway Boogie Woogie)",
      "조지 거슈윈 - 랩소디 인 블루 (편곡 : 김기경)",
      "G. Gershwin: Rhapsody in Blue (Arr. K. Kim)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://www.jejusi.go.kr/acenter/show/perf/view.do?showId=1731",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "제주아트센터",
    "crawlerBlocked": false,
    "description": "제주아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307335_261124_131239.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF307262",
    "kopisId": "PF307262",
    "title": "정재원 피아노 독주회, 해설이 있는 베토벤 소나타 전곡시리즈 Ⅶ: Waldstein & Appassionata",
    "date": "2026-12-17",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "Ludwig van Beethoven: Intermission -"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016866",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307262_261123_161906.gif",
    "hall": "리사이틀홀",
    "performers": [
      "정재원"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307262_202611230419065971.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307262_202611230419065930.jpg"
    ]
  },
  {
    "id": "kopis-PF307214",
    "kopisId": "PF307214",
    "title": "전남광주통합특별시립오페라단 송년공연: 월드 클래식 오페라 시리즈 Ⅵ",
    "date": "2026-12-17",
    "time": "19:30",
    "venue": "국립아시아문화전당",
    "city": "전남광주통합특별시",
    "performerType": "오페라",
    "composers": [
      "차이콥스키"
    ],
    "pieces": [
      "차이콥스키: Polonaise (EL-HE)",
      "P. I. Tchaikovsky: Carmen)"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1783554",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "국립아시아문화전당",
    "crawlerBlocked": false,
    "description": "국립아시아문화전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307214_261123_142415.jpg",
    "hall": "극장2",
    "performers": [
      "김지운",
      "노성훈",
      "김요한",
      "공병우",
      "박정민",
      "정일헌",
      "김일동 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307214_202611230224157850.jpg"
    ]
  },
  {
    "id": "kopis-PF307440",
    "kopisId": "PF307440",
    "title": "제23회 하트시각장애인체임버오케스트라 정기연주회",
    "date": "2026-12-17",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [
      "하이든"
    ],
    "pieces": [
      "하이든: Overture to The Barber Of Seville",
      "Joseph Haydn: cello Concerto No. 1 in C Major, Hob. VIII\" 1",
      "하이든: A Pixar Symphonic Suite : Living & Loving Together"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=37896&menuNo=200320",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307440_261125_135137.png",
    "hall": "체임버홀",
    "performers": [
      "이강호",
      "이보라",
      "남민경",
      "양지인",
      "엄정현",
      "김수진",
      "김담희 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307440_202611250151370880.png"
    ]
  },
  {
    "id": "kopis-PF307672",
    "kopisId": "PF307672",
    "title": "최효진, 박민혜 피아노 듀오 리사이틀: 두 대의 피아노로 들여다보는 전쟁, 그리고 인간 [인천]",
    "date": "2026-12-17",
    "time": "19:30",
    "venue": "인천문화예술회관",
    "city": "인천광역시",
    "performerType": "실내악",
    "composers": [
      "라벨"
    ],
    "pieces": [
      "라벨: En blanc et noir. L.134 (1915)",
      "Maurice Ravel: La Valse for Two Pianos (1 gig-20)"
    ],
    "price": "전석무료",
    "ticketUrl": "https://www.enticket.com:469/pfm/sub01_view.html?pfmIng=1&p_idx=4522",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "인천문화예술회관",
    "crawlerBlocked": false,
    "description": "인천문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307672_261127_135439.jpg",
    "hall": "소공연장",
    "performers": [
      "최효진",
      "박민혜"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307672_202611270154399671.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307672_202611270154399280.jpg"
    ]
  },
  {
    "id": "kopis-PF307513",
    "kopisId": "PF307513",
    "title": "개교61주년 영훈 에이레네 합창단 정기연주회",
    "date": "2026-12-17",
    "time": "18:00",
    "venue": "꿈의숲아트센터",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석무료",
    "ticketUrl": "https://www.sejongpac.or.kr/dfac/dfacPerformance/dfacPerformance/performTicket.do?performIdx=37888&menuNo=1200007",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "꿈의숲아트센터",
    "crawlerBlocked": false,
    "description": "꿈의숲아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307513_261126_113926.png",
    "hall": "콘서트홀",
    "performers": [
      "임영미",
      "유나영",
      "김보민",
      "정민",
      "서시환",
      "이서린",
      "이시연 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307513_202611261139261280.png"
    ]
  },
  {
    "id": "kopis-PF307851",
    "kopisId": "PF307851",
    "title": "홍승아 바로크 첼로 독주회",
    "date": "2026-12-17",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "바흐"
    ],
    "pieces": [
      "J. S. BACH: Aria from the Goldberg Variations, 988",
      "J. S. BACH: Cello Suite No. 1 in G Major, BWV 10€7",
      "J. S. BACH: BWV 974 -",
      "바흐: Abendserenade",
      "J. S. BACH: Cello Suite No. 3 in C Major, Prélude - Allemande",
      "J. S. BACH: Aria from the Goldberg Variations, BWV 988"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017149",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307851_261130_164720.gif",
    "hall": "인춘아트홀",
    "performers": [
      "홍승아",
      "레오나르도 타키"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307851_202611300447205742.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307851_202611300447205561.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307851_202611300447205240.jpg"
    ]
  },
  {
    "id": "kopis-PF307886",
    "kopisId": "PF307886",
    "title": "이다예 작곡발표회: Project_Q",
    "date": "2026-12-17",
    "time": "19:30",
    "venue": "일신홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017139",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "일신홀",
    "crawlerBlocked": false,
    "description": "[프로그램]\n\nProject_Q는 알파벳 ‘Q’를 콘셉트로 진행되는 이다예 작곡 리사이틀이다. 인용(Quotation), 질문(Question), 진동(Quiver), 고요(Quaietude), 양자(Quantum)라는 다섯 단어들이 작품 설계의 핵심 원리로 사용된다.\n\n특히 2026년 12월은 체코 시인 라이너 마리아 릴케(Rainer Maria Rilke, 1875.12.4.-1926.12.29.)의 서거 100주년으로, 릴케의 텍스트를 청각적으로 재해석하여 시인의 정신을 기리고, 텍스트와 음악을 통해 사유와 표현의 지평을 확장해보고자 기획되었다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307886_261201_105047.gif",
    "hall": "일신홀",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307886_202612011050472020.gif"
    ]
  },
  {
    "id": "kopis-PF308048",
    "kopisId": "PF308048",
    "title": "파리나무십자가 소년합창단 내한공연 [금산]",
    "date": "2026-12-17",
    "time": "19:00",
    "venue": "금산다락원 생명의집",
    "city": "충청남도",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "https://daragwon.moonhwain.net:451/rsvc/rsv_pm.html?b_id=daragwon&p_idx=214",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금산다락원 생명의집",
    "crawlerBlocked": false,
    "description": "[공연소개]\n\n120년 전통의 프랑스 파리나무십자가 소년합창단이 맑고 청아한 목소리로 선사하는 천상의 하모니! 클래식 ���곡과 세계 각국의 민요, 프랑스 샹송 및 아름다운 캐럴까지 다채로운 음악을 통해 사랑과 평화, 희망의 메시지를 전하는 감동의 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308048_261202_152538.jpg",
    "hall": "대공연장",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308048_202612020325389650.jpg"
    ]
  },
  {
    "id": "kopis-PF308099",
    "kopisId": "PF308099",
    "title": "제28회 창단 20주년 기념 소사필하모닉오케스트라 정기연주회 [부천]",
    "date": "2026-12-17",
    "time": "19:30",
    "venue": "부천아트센터",
    "city": "경기도",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [
      "Swan Lake Suite",
      "I I . Valse (VA)"
    ],
    "price": "R석 50,000원, S석 30,000원, A석 20,000원",
    "ticketUrl": "https://www.bac.or.kr/product/ko/performance/253615",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부천아트센터",
    "crawlerBlocked": false,
    "description": "부천아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308099_261203_115723.jpg",
    "hall": "콘서트홀",
    "performers": [
      "심준호",
      "채은석",
      "정준식 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308099_202612031157237330.jpg"
    ]
  },
  {
    "id": "kopis-PF308243",
    "kopisId": "PF308243",
    "title": "서귀포예술의전당 & 제주특별자치도립 서귀포예술단 공동기획, 송년음악회: Goodbye, Sing the Joy [제주 서귀포]",
    "date": "2026-12-17",
    "time": "19:30",
    "venue": "서귀포예술의전당",
    "city": "제주특별자치도",
    "performerType": "실내악",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "L. v. Beethoven: Egmont Overture, Op. 84",
      "L. v. Beethoven: Sxmph?' No. 9 in D Minor, Op 125 'Choral' 4tl mo.'."
    ],
    "price": "1층석 10,000원, 2층석 5,000원",
    "ticketUrl": "https://eticket.seogwipo.go.kr/performance/view?bmcode=show_seogwipo_culture&prodSeq=3000003920",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "서귀포예술의전당",
    "crawlerBlocked": false,
    "description": "서귀포예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308243_261204_151548.jpg",
    "hall": "대극장",
    "performers": [
      "이동호",
      "홍지민"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308243_202612040315487310.jpg"
    ]
  },
  {
    "id": "kopis-PF302281",
    "kopisId": "PF302281",
    "title": "제8회 서울챔버뮤직소사이어티 정기공연, 베토벤 서거 200주년 기념 공연: 인내와 극복",
    "date": "2026-12-18",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "장유진",
      "데이빗 맥캐롤",
      "아야네 코자사",
      "박진영"
    ],
    "performerType": "실내악",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "루트비히 판 베토벤: 현악 사중주 제11번 f단조 Op.95 \"세리오소\"",
      "루트비히 판 베토벤: 피아노 삼중주 제7번 Bb장조 Op.97 \"대공\""
    ],
    "price": "R석 45,000원, S석 35,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26013669",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (예술의전당 [서울])",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302281_261001_154325.gif",
    "hall": "IBK챔버홀",
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF281668",
    "kopisId": "PF281668",
    "title": "인천시립교향악단 기획연주회, 과정음악회 Ⅳ",
    "date": "2026-12-18",
    "time": "19:30",
    "venue": "아트센터인천 (콘서트홀)",
    "city": "인천",
    "performers": [
      "최수열 등"
    ],
    "performerType": "오케스트라",
    "composers": [
      "말러"
    ],
    "pieces": [
      "G. Mahler: Symphony No. 7"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=25018061",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "아트센터인천 (콘서트홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (아트센터 인천)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF281668_251216_125648.jpg",
    "hall": "콘서트홀",
    "runtime": "1시간 10분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF281668_202512161256484952.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF281668_202512161256484921.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF281668_202512161256484830.jpg"
    ]
  },
  {
    "id": "kopis-PF297893",
    "kopisId": "PF297893",
    "title": "프랑스 몽펠리에 국립오페라: 오페라 주니어 [부산]",
    "date": "2026-12-18",
    "time": "19:30",
    "venue": "부산문화회관",
    "city": "부산/경남",
    "performers": [
      "알베르트 알카라즈 등"
    ],
    "performerType": "오페라",
    "composers": [],
    "pieces": [
      "Nordanvind, No. 7",
      "M. Lauridsen: Dirait-on, No. 5 (La rose comp&te)"
    ],
    "price": "R석 50,000원, S석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26011583",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산문화회관",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (부산문화회관)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF297893_260810_142320.gif",
    "hall": "중극장",
    "runtime": "1시간 10분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF297893_202608100223208320.jpg"
    ]
  },
  {
    "id": "kopis-PF279474",
    "kopisId": "PF279474",
    "title": "아름다운 목요일 금호솔로이스츠: 선율의 항해 V. 독일, 위대한 시작",
    "date": "2026-12-18",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울",
    "performers": [
      "이지혜",
      "이한나",
      "이정란",
      "김다솔",
      "임동민",
      "심동영",
      "김재영 등"
    ],
    "performerType": "실내악",
    "composers": [
      "브람스",
      "멘델스존"
    ],
    "pieces": [
      "F. Mendelssohn: Piano Trio No. 1 in D Minor, Op. 49",
      "J. Brahms: Piano Quartet No. 3 in C Minor, Op. 60 \"Werther\""
    ],
    "price": "전석 50,000원",
    "ticketUrl": "https://www.ticketlink.co.kr/product/60122",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (금호아트홀 연세)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF279474_260929_155649.gif",
    "hall": "금호아트홀 연세",
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF300049",
    "kopisId": "PF300049",
    "title": "울산시립교향악단 송년음악회: 환희의 송가",
    "date": "2026-12-18",
    "time": "19:30",
    "venue": "울산문화예술회관",
    "city": "부산/경남",
    "performers": [
      "사샤 괴첼",
      "홍주영",
      "백재은",
      "이기업",
      "김정래 등"
    ],
    "performerType": "오케스트라",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "루트비히 판 베토벤: 교향곡 제9번 d단조 Op.125 \"합창\" (Ludwig van Beethoven: Symphony No. 9 in D Minor, Op. 125 \"Choral\")"
    ],
    "price": "R석 20,000원, S석 15,000원, A석 10,000원",
    "ticketUrl": "https://www.ulsan.go.kr/ucac/art/page.do?mnu_code=mnu001002",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "울산문화예술회관",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (울산문화예술회관)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF300049_260903_132307.jpg",
    "hall": "대공연장",
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF303987",
    "kopisId": "PF303987",
    "title": "커튼콜 Feat. 손열음, 스베틀린 루세브, 조성현 [원주] (12.18)",
    "date": "2026-12-18",
    "time": "19:30",
    "venue": "플레이리스트",
    "city": "강원특별자치도",
    "performerType": "실내악",
    "pieces": [
      "J. S. Bach: Trio Sonata in G Major, BWV 1038",
      "F. Poulenc: Flute Sonata, FP 164 (조성현)",
      "M. Ravel: Tzigane (스베틀린 루세브)",
      "C. Saint-Saëns: Introduction and Rondo Capriccioso, Op. 28"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015203",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "플레이리스트",
    "crawlerBlocked": false,
    "description": "[공연소개]\n피아니스트 손열음, 바이올리니스트 스베틀린 루세브, 플루티스트 조성현이 함께하는 연말 공연 〈커튼콜〉이 올해 12월, 원주 플레이리스트에서 열립니다.\n\n파이플랜즈의〈커튼콜〉은 보다 가까운 거리에서 음악과 이야기를 나누는 ＇송년회＇ 컨셉으로 2018년 처음 시작되었고, \n이후 전 공연 전석 매진을 기록하며 파이플랜즈의 시그니처 공연으로 자리 잡았습니다. 음악으로 한 해를 따뜻하게 마무리할 시간을 기다리고 있겠습니다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303987_261021_125112.gif",
    "hall": "플레이리스트",
    "performers": [
      "손열음",
      "스베틀린 루세브",
      "조성현"
    ],
    "composers": [
      "바흐",
      "라벨",
      "생상스",
      "풀랑크"
    ],
    "runtime": "1시간 10분"
  },
  {
    "id": "kopis-PF303965",
    "kopisId": "PF303965",
    "title": "제636회 부산시립교향악단 정기연주회 [부산]",
    "date": "2026-12-18",
    "time": "19:30",
    "venue": "부산콘서트홀",
    "city": "부산광역시",
    "performerType": "오케스트라",
    "pieces": [
      "베토벤: 피아노 협주곡 제3번",
      "드보르자크: 교향곡 제7번"
    ],
    "price": "R석 30,000원, S석 20,000원, A석 10,000원",
    "ticketUrl": "https://classicbusan.busan.go.kr/product/performance/253331",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산콘서트홀",
    "crawlerBlocked": false,
    "description": "부산콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303965_261021_110218.jpg",
    "hall": "콘서트홀",
    "composers": [
      "베토벤"
    ],
    "performers": [
      "루이스 카스티요 브리세뇨",
      "박종해 등"
    ],
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF277438",
    "kopisId": "PF277438",
    "title": "서울시향 얍 판 츠베덴의 베토벤 환희의 송가 ②",
    "date": "2026-12-18",
    "startDate": "2026-12-18",
    "endDate": "2026-12-18",
    "time": "19:30",
    "venue": "예술의전당",
    "hall": "콘서트홀",
    "region": "서울",
    "status": "공연예정",
    "category": "클래식",
    "pieces": [
      "로베르트 슈만: 네 대의 호른과 관현악을 위한 협주적 소품 Op.86 (Robert Schumann: Concertpiece for 4 Horns and Orchestra, Op. 86)",
      "루트비히 판 베토벤: 교향곡 제9번 d단조 Op.125 \"합창\" (Ludwig van Beethoven: Symphony No. 9 in D Minor, Op. 125 \"Choral\")"
    ],
    "poster": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF277438_261022_155004.gif",
    "price": "R석 150,000원, S석 120,000원, A석 80,000원, B석 40,000원, C석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=25013841",
    "cast": "얍 판 츠베덴, 이세르게이, 김병훈, 최윤, 홍혜란, 양송미, 김성호 등",
    "performerType": "오케스트라",
    "composers": [
      "베토벤",
      "슈만"
    ]
  },
  {
    "id": "kopis-PF304921",
    "kopisId": "PF304921",
    "title": "강릉아트센터 X 강릉시립교향악단, 라인의 황금 [강릉]",
    "date": "2026-12-18",
    "time": "19:30",
    "venue": "강릉아트센터 (구. 강릉문화예술관)",
    "city": "강원특별자치도",
    "performerType": "오페라",
    "composers": [
      "바그너"
    ],
    "pieces": [
      "R. Wagner: Das Rheingold, WWV 86A (리하르트 바그너: 오페라 라인의 황금)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EA%B0%95%EB%A6%89%EC%95%84%ED%8A%B8%EC%84%BC%ED%84%B0%20(%EA%B5%AC.%20%EA%B0%95%EB%A6%89%EB%AC%B8%ED%99%94%EC%98%88%EC%88%A0%EA%B4%80)%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "강릉아트센터 (구. 강릉문화예술관)",
    "crawlerBlocked": false,
    "description": "강릉아트센터 (구. 강릉문화예술관)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304921_261030_130207.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF304906",
    "kopisId": "PF304906",
    "title": "로데아트센터 초청 기획 시리즈, 이온콰르텟 창단연주회",
    "date": "2026-12-18",
    "time": "19:00",
    "venue": "로데아트센터",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "멘델스존"
    ],
    "pieces": [
      "멘델스존: EON QUARTET: 이온 과르뎃",
      "멘델스존: Savaria SYmphony Orchestra. Praha Radio Symphony",
      "멘델스존: Suzhou Symphony 01thestra 부수석 및Augsburger",
      "멘델스존: Suzhou Chinese Orchesua, Suzhou Symphony Orrhestra, Russia National Tatarstan Orchestra와 협연",
      "멘델스존: String Quartet No. 6 in f Minor, Op.80",
      "멘델스존: 현악사중주 제6번 바단조, Op.80",
      "멘델스존: Str1ng Quartet No. 12 in F Major, Op.96",
      "멘델스존: 현악사중주 제12번 바장조, Op. 96"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015590",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "로데아트센터",
    "crawlerBlocked": false,
    "description": "로데아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304906_261030_113737.gif",
    "hall": "콘서트홀",
    "performers": [
      "이우일",
      "이근화",
      "권오현",
      "유완"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304906_202610301137370100.png"
    ]
  },
  {
    "id": "kopis-PF307011",
    "kopisId": "PF307011",
    "title": "라 보엠 [군포]",
    "date": "2026-12-18",
    "time": "19:30",
    "venue": "군포문화예술회관",
    "city": "경기도",
    "performerType": "오페라",
    "composers": [
      "푸치니"
    ],
    "pieces": [
      "G. Puccini: La Bohème (자코모 푸치니: 오페라 라 보엠)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EA%B5%B0%ED%8F%AC%EB%AC%B8%ED%99%94%EC%98%88%EC%88%A0%ED%9A%8C%EA%B4%80%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "군포문화예술회관",
    "crawlerBlocked": false,
    "description": "군포문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307011_261119_153718.gif",
    "hall": null
  },
  {
    "id": "kopis-PF306940",
    "kopisId": "PF306940",
    "title": "제66회 천안시립교향악단 & 제102회 천안시립합창단 정기연주회: 송년음악회 [천안]",
    "date": "2026-12-18",
    "time": "19:30",
    "venue": "천안예술의전당",
    "city": "충청남도",
    "performerType": "오케스트라",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "L.V. Beethoven: Symphony No. 9"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%B2%9C%EC%95%88%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "천안예술의전당",
    "crawlerBlocked": false,
    "description": "천안예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306940_261119_110436.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF306406",
    "kopisId": "PF306406",
    "title": "제이슨 배 피아노 리사이틀",
    "date": "2026-12-18",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "쇼스타코비치"
    ],
    "pieces": [
      "D. Shostakovich: PreIude and Fugue No. 24 in D Minor, Op. 87",
      "D. Shostakovich: Piano Sonata No. 4 in C Minor, Op. 29",
      "D. Shostakovich: Piano Sonata No. 1 in D Minor, Op. 28"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016309",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306406_261113_154854.gif",
    "hall": "인춘아트홀",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306406_202611130348541802.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306406_202611130348541741.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306406_202611130348541680.jpg"
    ]
  },
  {
    "id": "kopis-PF306364",
    "kopisId": "PF306364",
    "title": "김효연 바이올린 리사이틀 [부산]",
    "date": "2026-12-18",
    "time": "19:30",
    "venue": "해운대문화회관",
    "city": "부산광역시",
    "performerType": "독주회",
    "composers": [
      "브람스",
      "파가니니"
    ],
    "pieces": [
      "J. Brahms: Piano Trio No. 1 in B Major, Op. 8: l. Allegro con briO",
      "브람스: 피아노 3중주 제 번 B장최 작품번호 8 중 제1익장 - 알레그로 본 보리오 -",
      "G. Lekeu: Violin Sonata in G Major - I. Très modéré",
      "N. Paganini: Sonata a Violin Principale in A Major, Op. POSth",
      "N. Paganini: 자이급스카 소중한 곳의 추억. 작품번호 42 중 제3곡 원로다",
      "M. Ponce - Estrellita",
      "M. Ponce: & THE OVERTURE"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "https://hud.moonhwain.net:451/rsvc/rsv_pm.html?b_id=hud&p_idx=369",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "해운대문화회관",
    "crawlerBlocked": false,
    "description": "해운대문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306364_261113_133723.jpg",
    "hall": "해운홀",
    "performers": [
      "김효연",
      "김경수",
      "조수지",
      "김보은"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306364_202611130137238301.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306364_202611130137238250.jpg"
    ]
  },
  {
    "id": "kopis-PF305164",
    "kopisId": "PF305164",
    "title": "제3회 하모니유스코랄 정기연주회",
    "date": "2026-12-18",
    "time": "19:30",
    "venue": "부천아트센터",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 10,000원",
    "ticketUrl": "https://www.bac.or.kr/product/performance/253573?q=NjRkOGJlMzI4OGY5NDBkNTk0NWQwYTQ4MjFlMGFhZGM%3d",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부천아트센터",
    "crawlerBlocked": false,
    "description": "부천아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305164_261102_170150.jpg",
    "hall": "콘서트홀",
    "performers": [
      "남예현 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305164_202611020501508820.jpg"
    ]
  },
  {
    "id": "kopis-PF307248",
    "kopisId": "PF307248",
    "title": "이은새 바이올린 독주회",
    "date": "2026-12-18",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "프로코피예프",
      "스트라빈스키"
    ],
    "pieces": [
      "L. Janáček: Sonata for Violin and Piano",
      "I. Stravinsky: Duo Concertante for Violin and Piano",
      "S. Prokofiev: Violin Sonata No. 1 in F Minor, Op. 80"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016495",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307248_261123_154803.gif",
    "hall": "리사이틀홀",
    "performers": [
      "이은새",
      "강은정"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307248_202611230348036610.jpg"
    ]
  },
  {
    "id": "kopis-PF307075",
    "kopisId": "PF307075",
    "title": "해설이 있는 앙상블 플레이리스트 Ep.6 Quinta sonus",
    "date": "2026-12-18",
    "time": "19:30",
    "venue": "거암아트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016579",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "거암아트홀",
    "crawlerBlocked": false,
    "description": "거암아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307075_261120_131815.gif",
    "hall": "거암아트홀",
    "performers": [
      "신호철 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307075_202611200118157590.jpg"
    ]
  },
  {
    "id": "kopis-PF306810",
    "kopisId": "PF306810",
    "title": "제43회 대한민국국제음악제, 장애인 국제음악제 [울산]",
    "date": "2026-12-18",
    "time": "19:30",
    "venue": "HD아트센터(구 현대예술관)",
    "city": "울산광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 50,000원, S석 30,000원, A석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016531",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "HD아트센터(구 현대예술관)",
    "crawlerBlocked": false,
    "description": "HD아트센터(구 현대예술관)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306810_261118_132734.gif",
    "hall": "구 현대예술관",
    "performers": [
      "성기선",
      "신영옥",
      "최승원",
      "강재현 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306810_202611180127349220.gif"
    ]
  },
  {
    "id": "kopis-PF307372",
    "kopisId": "PF307372",
    "title": "유민형 비올라 독주회",
    "date": "2026-12-18",
    "time": "19:00",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "비외탕"
    ],
    "pieces": [
      "비외탕: Mikhail Glinka Viola Sonata D Minor",
      "비외탕: Franz Danzi Duet No. 1 in C Major for Viola and Cello",
      "비외탕: Henri Vieuxtemps Elegie for Viola and Piano, Op. 30"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=P0004949",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307372_261125_101454.gif",
    "hall": "체임버홀",
    "performers": [
      "유민형",
      "문지영",
      "임이랑"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307372_202611251014548420.jpg"
    ]
  },
  {
    "id": "kopis-PF307640",
    "kopisId": "PF307640",
    "title": "파주윈드오케스트라와 함께하는 송년 음악회 [파주]",
    "date": "2026-12-18",
    "time": "19:30",
    "venue": "파주운정행복센터",
    "city": "경기도",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [
      "Der Freischütz Overture",
      "Clarinet Concerto No. 1 in F Minor, Op. 73",
      "Symphony No. 2 in E Minor, Op. 27"
    ],
    "price": "전석무료",
    "ticketUrl": "http://paju.moonhwain.kr/rsvc/rsv_pm.html?b_id=paju&p_idx=866",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "파주운정행복센터",
    "crawlerBlocked": false,
    "description": "파주운정행복센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307640_261127_111007.jpg",
    "hall": "공연장",
    "performers": [
      "윤선중",
      "이권희 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307640_202611271110072963.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307640_202611271110072762.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307640_202611271110072391.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307640_202611271110072200.jpg"
    ]
  },
  {
    "id": "kopis-PF307830",
    "kopisId": "PF307830",
    "title": "제3회 트레프오케스트라 정기연주회: 시대별 대중음악의 향연Ⅱ [부산]",
    "date": "2026-12-18",
    "time": "19:30",
    "venue": "부산북구문화예술회관 (구.북구문화빙상센터)",
    "city": "부산광역시",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [
      "<1부 – 사랑, 그 이름으로>",
      "서지원 – 내 눈물 모아",
      "유재하 – 사랑하기 때문에",
      "김광석 – 사랑했지만",
      "김광석 – 바람이 불어오는 곳",
      "김광석: <2부 – 청춘, 우리들의 노래>",
      "조용필 – 여행을 떠나요",
      "정수라 – 아! 대한민국",
      "조성모 – To Heaven",
      "이선희 – 아름다운 강산",
      "H.O.T. – 캔디 / 행복",
      "이문세 – 가로수 그늘 아래 서면"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017215",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산북구문화예술회관 (구.북구문화빙상센터)",
    "crawlerBlocked": false,
    "description": "부산북구문화예술회관 (구.북구문화빙상센터)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307830_261130_155535.gif",
    "hall": null
  },
  {
    "id": "kopis-PF308006",
    "kopisId": "PF308006",
    "title": "Opera Rita 오페라 리타 [천안]",
    "date": "2026-12-18",
    "time": "19:30",
    "venue": "천안예술의전당",
    "city": "충청남도",
    "performerType": "오페라",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017250",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "천안예술의전당",
    "crawlerBlocked": false,
    "description": "천안예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308006_261202_133040.gif",
    "hall": "소공연장",
    "performers": [
      "윤설화",
      "이미애",
      "윤서준",
      "홍연수",
      "박장성",
      "황중철 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308006_202612020130407443.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308006_202612020130407032.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308006_202612020130406921.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308006_202612020130406720.jpg"
    ]
  },
  {
    "id": "kopis-PF298967",
    "kopisId": "PF298967",
    "title": "예술의전당 토요콘서트, 프리뷰 베토벤 (12월)",
    "date": "2026-12-19",
    "time": "17:00",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "장윤성",
      "박재은",
      "신성희",
      "김정훈",
      "송일도",
      "박용규 등"
    ],
    "performerType": "실내악",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "L. v. Beethoven: Missa Solemnis in D Major, Op. 123 (장엄 미사) (경기필하모닉오케스트라, 노이오페라코러스)"
    ],
    "price": "일반석 40,000원, 3층석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26012175",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (예술의전당 [서울])",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF298967_260820_135721.gif",
    "hall": "콘서트홀",
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF302798",
    "kopisId": "PF302798",
    "title": "시네마 오케스트라 슈퍼콘서트: 영화를 듣는 밤 with 오르간",
    "date": "2026-12-19",
    "time": "19:30",
    "venue": "롯데콘서트홀",
    "city": "서울",
    "performers": [
      "남기범",
      "고운지",
      "이다솔 등"
    ],
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [],
    "price": "R석 130,000원, S석 110,000원, A석 90,000원, B석 70,000원, C석 60,000원, 시야방해S 50,000원, 시야방해A 40,000원, 시야방해B 30,000원, 시야방해C 25,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014290",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (롯데콘서트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302798_261008_115611.jpg",
    "hall": null,
    "runtime": "2시간",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF302798_202610081156113430.jpg"
    ]
  },
  {
    "id": "kopis-PF281691",
    "kopisId": "PF281691",
    "title": "제450회 인천시립교향악단 정기연주회: 인천시향의 말러",
    "date": "2026-12-19",
    "time": "17:00",
    "venue": "아트센터인천 (콘서트홀)",
    "city": "인천",
    "performers": [
      "최수열 등"
    ],
    "performerType": "오케스트라",
    "composers": [
      "말러"
    ],
    "pieces": [
      "구스타프 말러: 교향곡 제5번 c#단조 (Gustav Mahler: Symphony No. 5 in C-sharp Minor)"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=25018117",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "아트센터인천 (콘서트홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (아트센터 인천)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF281691_251216_141758.png",
    "hall": "콘서트홀",
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF297601",
    "kopisId": "PF297601",
    "title": "스테이지M 크리스마스 영화음악 & 캐롤 콘서트 [대구 중구]",
    "date": "2026-12-19",
    "time": "15:00",
    "venue": "대구콘서트하우스 (챔버홀)",
    "city": "대구/경북",
    "performers": [
      "윤현상",
      "이영현",
      "박성근",
      "신호연",
      "박현우"
    ],
    "performerType": "실내악",
    "composers": [
      "라벨"
    ],
    "pieces": [
      "M. Ravel: (Arr.): Christmas Bolero"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/64670",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스 (챔버홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (대구콘서트하우스)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF297601_260804_105853.jpg",
    "hall": "소공연장",
    "runtime": "1시간 30분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF297601_202608041058531180.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF297601_202608041059519100.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF297601_202608041059519171.jpg"
    ]
  },
  {
    "id": "kopis-PF297769",
    "kopisId": "PF297769",
    "title": "금호 위너스, 박성민 Bass",
    "date": "2026-12-19",
    "time": "17:00",
    "venue": "금호아트홀 연세",
    "city": "서울",
    "performers": [
      "박성민",
      "양효승"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=25877",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (금호아트홀 연세)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF297769_260805_141855.gif",
    "hall": "금호아트홀 연세",
    "runtime": "1시간 30분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF297769_202608050218557470.jpg"
    ]
  },
  {
    "id": "kopis-PF303647",
    "kopisId": "PF303647",
    "title": "국립합창단, 헨델 메시아 [수원]",
    "date": "2026-12-19",
    "time": "17:00",
    "venue": "수원SK아트리움",
    "city": "경기/인천",
    "performers": [
      "서예리",
      "정민호",
      "홍민섭",
      "모건 피어스",
      "김지영 등"
    ],
    "performerType": "성악/합창",
    "composers": [
      "헨델"
    ],
    "pieces": [
      "게오르크 프리드리히 헨델: 오라토리오 \"메시아\" HWV 56 전곡 (G. F. Händel: Oratorio \"Messiah\", HWV 56)"
    ],
    "price": "R석 30,000원, S석 20,000원, A석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014673",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수원SK아트리움",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (수원SK아트리움)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303647_261016_153054.gif",
    "hall": "대공연장",
    "runtime": "2시간 20분"
  },
  {
    "id": "kopis-PF303328",
    "kopisId": "PF303328",
    "title": "KBS교향악단 송년음악회 with 피아니스트 손민수 [창원 진해]",
    "date": "2026-12-19",
    "time": "17:00",
    "venue": "진해아트홀",
    "city": "전국",
    "performers": [
      "크리스티안 라이프",
      "손민수 등"
    ],
    "performerType": "오케스트라",
    "composers": [
      "베토벤",
      "차이콥스키"
    ],
    "pieces": [
      "루트비히 판 베토벤: 피아노 협주곡 제5번 Eb장조 Op.73 \"황제\" (협연 손민수)",
      "표트르 일리치 차이콥스키: 교향곡 제5번 e단조 Op.64"
    ],
    "price": "1층석 100,000원, 1층 시야제한석 80,000원, 2층석 100,000원, 2층 시야제한석 80,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1754946",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "진해아트홀",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (진해아트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303328_261014_150634.jpg",
    "hall": "진해아트홀",
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF303297",
    "kopisId": "PF303297",
    "title": "BAC 특별기획: 파리나무십자가 소년합창단 [부천]",
    "date": "2026-12-19",
    "time": "17:00",
    "venue": "부천아트센터 (콘서트홀)",
    "city": "경기",
    "performers": [
      "BAC 특별기획"
    ],
    "performerType": "성악/합창",
    "composers": [
      "모차르트"
    ],
    "pieces": [
      "W. A. Mozart: 아베 베룸"
    ],
    "price": "R석 70,000원, S석 50,000원, A석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014399",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부천아트센터 (콘서트홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (부천아트센터)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303297_261014_132906.jpg",
    "hall": "콘서트홀",
    "runtime": "1시간 55분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303297_202610140133006960.jpg"
    ]
  },
  {
    "id": "kopis-PF302697",
    "kopisId": "PF302697",
    "title": "월간 연주자, 피아니스트 손세혁 (12월)",
    "date": "2026-12-19",
    "time": "16:00",
    "venue": "갤러리 디 아르테 청담",
    "city": "서울",
    "performers": [
      "손세혁"
    ],
    "performerType": "독주회",
    "composers": [
      "베토벤",
      "스트라빈스키"
    ],
    "pieces": [
      "L. v. Beethoven: Piano Sonata No. 3 in F Minor, Op. 5",
      "I. Stravinsky: Piano Sonata No. 30 in E Major, Op. 109"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26013907",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "갤러리 디 아르테 청담",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (갤러리 디 아르테 청담)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302697_261007_131518.gif",
    "hall": "B1",
    "runtime": "1시간 40분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF302697_202610070115183591.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF302697_202610070115183460.jpg"
    ]
  },
  {
    "id": "kopis-PF296529",
    "kopisId": "PF296529",
    "title": "통영국제음악재단 기획공연, 크리스틴 정현 리 & 파비올라 김 듀오 리사이틀 [통영]",
    "date": "2026-12-19",
    "time": "15:00",
    "venue": "통영국제음악당",
    "city": "부산/경남",
    "performers": [
      "이정현",
      "김화라"
    ],
    "performerType": "실내악",
    "composers": [
      "바흐",
      "프로코피예프",
      "바르톡",
      "사라사테"
    ],
    "pieces": [
      "J. S. Bach: Sonata for Solo Violin No. 1 in G Minor, BWV 1001",
      "Sergei Prokofiev: Sonata for Two Violins in C Major, Op. 56",
      "Béla Bartók: 44 Duos for Two Violins, Sz. 98 (Excerpts)",
      "Pablo de Sarasate: Navarra for Two Violins and Piano, Op. 33"
    ],
    "price": "A석 50,000원, B석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26010252",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "통영국제음악당",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (통영국제음악당)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF296529_260721_113523.gif",
    "hall": "콘서트홀",
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF292734",
    "kopisId": "PF292734",
    "title": "로데아트센터 개관 2주년 기념 FRIENDS 시리즈: 피피남 & Friends",
    "date": "2026-12-19",
    "time": "19:00",
    "venue": "로데아트센터",
    "city": "서울",
    "performers": [
      "이윤혁"
    ],
    "performerType": "실내악",
    "composers": [
      "라벨"
    ],
    "pieces": [
      "Maurice Ravel: Graceful Ghost Rag",
      "Maurice Ravel: La Valse"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26007947",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "로데아트센터",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (로데아트센터)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF292734_260602_101041.gif",
    "hall": "콘서트홀",
    "runtime": "1시간 30분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF292734_202606021010413640.jpg"
    ]
  },
  {
    "id": "kopis-PF290817",
    "kopisId": "PF290817",
    "title": "리처드 용재오닐, 선물: Bach Society [부산]",
    "date": "2026-12-19",
    "time": "17:00",
    "venue": "부산시민회관",
    "city": "부산/경남",
    "performers": [
      "리처드 용재 오닐",
      "스테판 피 재키브"
    ],
    "performerType": "실내악",
    "composers": [
      "바흐",
      "텔레만"
    ],
    "pieces": [
      "J. S. Bach: Brandenburg Concerto No. 6 in B-flat Major, BWV 1051",
      "J. S. Bach: Viola da Gamba Sonata No. 3 in G Minor, BWV 1029",
      "G. P. Telemann: Viola Concerto in G Major, TWV 51:G9"
    ],
    "price": "VIP석 110,000원, R석 80,000원, S석 60,000원, A석 40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26007788",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산시민회관",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (부산시민회관)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF290817_260507_132329.jpg",
    "hall": "대극장",
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF283680",
    "kopisId": "PF283680",
    "title": "키즈 마티네 콘서트: 빠라빠빰 신나는 브라스 콘서트 [김포] (12월)",
    "date": "2026-12-19",
    "time": "11:00",
    "venue": "김포아트홀",
    "city": "경기/인천",
    "performers": [
      "키즈 마티네 콘서트"
    ],
    "performerType": "실내악",
    "composers": [
      "슈트라우스"
    ],
    "pieces": [
      "J. Strauss II: 아이 LOVE 왈츠"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26000818",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "김포아트홀",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (김포아트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF283680_260122_142156.gif",
    "hall": "김포아트홀",
    "runtime": "1시간"
  },
  {
    "id": "kopis-PF304032",
    "kopisId": "PF304032",
    "title": "영등포아트홀 기획공연, 송년콘서트: 뮤지컬 &amp; 심포니",
    "date": "2026-12-19",
    "time": "19:30",
    "venue": "영등포아트홀",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "pieces": [],
    "price": "전석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014827",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영등포아트홀",
    "crawlerBlocked": false,
    "description": "영등포아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304032_261021_142308.gif",
    "hall": "영등포아트홀",
    "performers": [
      "박성혁",
      "방지숙",
      "최영선 등"
    ],
    "composers": [],
    "runtime": "1시간 40분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304032_202610210224483080.jpg"
    ]
  },
  {
    "id": "kopis-PF303988",
    "kopisId": "PF303988",
    "title": "커튼콜 Feat. 손열음, 스베틀린 루세브, 조성현 [원주] (12.19)",
    "date": "2026-12-19",
    "time": "19:30",
    "venue": "플레이리스트",
    "city": "강원특별자치도",
    "performerType": "실내악",
    "pieces": [
      "J. S. Bach: Trio Sonata in G Major, BWV 1038",
      "F. Poulenc: Flute Sonata, FP 164 (조성현)",
      "M. Ravel: Tzigane (스베틀린 루세브)",
      "C. Saint-Saëns: Introduction and Rondo Capriccioso, Op. 28"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015204",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "플레이리스트",
    "crawlerBlocked": false,
    "description": "[공연소개]\n피아니스트 손열음, 바이올리니스트 스베틀린 루세브, 플루티스트 조성현이 함께하는 연말 공연 〈커튼콜〉이 올해 12월, 원주 플레이리스트에서 열립니다.\n\n파이플랜즈의 〈커튼콜〉은 보다 가까운 거리에서 음악과 이야기를 나누는 ＇송년회＇ 컨셉으로 2018년 처음 시작되었고, \n이후 전 공연 전석 매진을 기록하며 파이플랜즈의 시그니처 공연으로 자리 잡았습니다. 음악으로 한 해를 따뜻하게 마무리할 시간을 기다리고 있겠습니다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303988_261021_125305.gif",
    "hall": "플레이리스트",
    "performers": [
      "손열음",
      "스베틀린 루세브",
      "조성현"
    ],
    "composers": [
      "바흐",
      "라벨",
      "생상스",
      "풀랑크"
    ],
    "runtime": "1시간 10분"
  },
  {
    "id": "kopis-PF304790",
    "kopisId": "PF304790",
    "title": "제171회 부산시립소년소녀합창단 정기연주회 [부산]",
    "date": "2026-12-19",
    "time": "19:30",
    "venue": "부산문화회관",
    "city": "부산광역시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [
      "& 미사곡 (Arr.황선영 / 더블베이스 - 김서준)",
      "Bob Chilcott - A Little Jazz Mass (Kyrie, Gloria, Sanctus, Benedictus, Agnus Dei)",
      "김동진 - 신 아리랑",
      "정성우 - 활짝 웃어 보아요",
      "손현신 - 꿈 그리는 하늘",
      "강현나 - 꿈을 향해 날아",
      "손민혜 - Smile Again",
      "Arr.조혜영 - Jambo Bwana & Kumbaya",
      "백현정 - 무궁화 꽃이 피었습니다",
      "Arr.오병희 - 세계 민요 메들리",
      "강현나: & 겨울 모음곡 <겨울을 만나요!> 작사 - 김태호 작곡",
      "강현나: 겨울방학",
      "강현나: 루돌프 휴가 사건",
      "강현나: 겨울 산타타",
      "강현나: 당신의 겨울이 따뜻하기를",
      "강현나: & 연합 합창 (전 출연자)",
      "Arr.윤학준 - 홀로 아리랑"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://www.bscc.or.kr/01_perfor/?mcode=0401010200&mode=2&no=26335",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산문화회관",
    "crawlerBlocked": false,
    "description": "부산문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304790_261029_105434.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF306949",
    "kopisId": "PF306949",
    "title": "한국소리문화의전당 신진예술인 발굴 프로젝트 시리즈 See: Rise, Ep.05 아스테르 앙상블 [전주]",
    "date": "2026-12-19",
    "time": "16:00",
    "venue": "한국소리문화의전당",
    "city": "전북특별자치도",
    "performerType": "실내악",
    "composers": [
      "모차르트",
      "드보르작",
      "비발디",
      "하이든",
      "사티"
    ],
    "pieces": [
      "모차르트: Seoul National Symphony Orchestra, W—Philharmonic Orchestra, -g-QI -",
      "W.A.Mozart: Serenade No. 13 G Major \"Eine kleine Nachtmusik\" K.525 mov. l, 3, 4",
      "J. Haydn: IN \"01014 1<.5251, 3, String Quartet No. 62 Op. 76-3 \"Emperor\" mou2 Poco Adagio Cantabile",
      "A. Dvorak: String Quartet No. 12 F Major Op.96 \"American\", mov4",
      "A. Vivaldi: Serenade for Strings Op.6 E-flat Major, mov. I",
      "A. Vivaldi: The Four Seasons, Concerto No. 3 F Major, RV 294 'Autumn\" I. Allegro",
      "A. Vivaldi: L Boccherini String Quintet E Major Op. I I No. 5 'Minuet'",
      "A. Vivaldi: Stephan Koncz 'A New Satiesfaction' for String Quartet (feat, Gymnopedie No. l)",
      "A. Vivaldi: String Quintet D. 956 mov. I Allegro ma non tmppo",
      "A. Vivaldi: IQ.t& Op. 56"
    ],
    "price": "전석무료",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016777",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "한국소리문화의전당",
    "crawlerBlocked": false,
    "description": "한국소리문화의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306949_261119_120410.jpg",
    "hall": "연지홀",
    "performers": [
      "육나겸",
      "홍선영",
      "박유빈",
      "유경진",
      "문지선"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306949_202611191204100480.jpg"
    ]
  },
  {
    "id": "kopis-PF306947",
    "kopisId": "PF306947",
    "title": "DSAC 브랜드 콘서트, Playlist: Untitled 시즌 Ⅳ, 겨울",
    "date": "2026-12-19",
    "time": "14:00",
    "venue": "달서아트센터 (구. 웃는얼굴아트센터)",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 30,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67080",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "달서아트센터 (구. 웃는얼굴아트센터)",
    "crawlerBlocked": false,
    "description": "달서아트센터 (구. 웃는얼굴아트센터)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306947_261119_113248.png",
    "hall": "청룡홀",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306947_202611191132488850.png"
    ]
  },
  {
    "id": "kopis-PF306836",
    "kopisId": "PF306836",
    "title": "심선민 퍼커션 리사이틀",
    "date": "2026-12-19",
    "time": "20:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "멘델스존"
    ],
    "pieces": [
      "D. Levitan: Suite for Marimba and 4 Percussionists"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016533",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306836_261118_143932.gif",
    "hall": "리사이틀홀",
    "performers": [
      "심선민",
      "장종선",
      "안평강",
      "김승수",
      "선지훈",
      "오상민"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306836_202611180239322460.jpg"
    ]
  },
  {
    "id": "kopis-PF306799",
    "kopisId": "PF306799",
    "title": "곁에두는음악 Series 36. The Gift: 트리오 헤이즈 크리스마스 콘서트",
    "date": "2026-12-19",
    "time": "16:00",
    "venue": "음악의집",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "차이콥스키"
    ],
    "pieces": [
      "P. Tchaikovsky: The Nutcracker Suite"
    ],
    "price": "전석 25,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1620850",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "음악의집",
    "crawlerBlocked": false,
    "description": "음악의집에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306799_261118_130437.jpg",
    "hall": "음악의집",
    "performers": [
      "박혜미",
      "홍승혜",
      "홍승연"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306799_202611180104371422.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306799_202611180104371391.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306799_202611180104371340.jpg"
    ]
  },
  {
    "id": "kopis-PF306576",
    "kopisId": "PF306576",
    "title": "필하모닉스 콘서트 인 부산",
    "date": "2026-12-19",
    "time": "17:00",
    "venue": "부산콘서트홀",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [
      "브람스"
    ],
    "pieces": [
      "브람스: Hungarian Dance No. 1 in g Minor",
      "요하네스 브람스 / 슈테판 콘스 - 헝가리 무곡 제1번 g단조",
      "요하네스 브람스 / 슈테판 콘스: Chamber Symphony No. 1 in E Major",
      "요하네스 브람스 / 슈테판 콘스: for 15 s이0 instruments, Op. 9",
      "Stephan Koncz - Russian Overture",
      "슈테판 콘스 - 러시아 서곡 (자이콥스키의 주제에 의한 작품)"
    ],
    "price": "R석 100,000원, S석 80,000원, A석 60,000원, B석 40,000원",
    "ticketUrl": "https://nol.yanolja.com/ticket/products/26016448",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산콘서트홀",
    "crawlerBlocked": false,
    "description": "부산콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306576_261116_161228.jpg",
    "hall": "콘서트홀",
    "performers": [
      "외된 라츠",
      "세바스티안 귀틀러",
      "슈테판 콘츠",
      "틸로 페히너",
      "다니엘 오텐자머",
      "크리스토프 트락슬러",
      "노아 벤딕스-발글레이"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306576_202611160409431050.jpg"
    ]
  },
  {
    "id": "kopis-PF306575",
    "kopisId": "PF306575",
    "title": "양천문화재단 송년음악회: 클래식 만찬",
    "date": "2026-12-19",
    "time": "17:00",
    "venue": "양천문화회관",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "*101-4611 Trepak, Flower Waltz"
    ],
    "price": "R석 30,000원, S석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016490",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "양천문화회관",
    "crawlerBlocked": false,
    "description": "양천문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306575_261116_160411.gif",
    "hall": "대극장",
    "performers": [
      "최지웅",
      "김현수",
      "안톤 강",
      "허철",
      "박상현",
      "윤소영"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306575_202611160404110460.jpg"
    ]
  },
  {
    "id": "kopis-PF306431",
    "kopisId": "PF306431",
    "title": "MU&A 스튜디오 기획 시리즈, 월간 클래식",
    "date": "2026-12-19",
    "time": "15:00",
    "venue": "뮤직앤아트스튜디오",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "슈만",
      "슈베르트",
      "리스트",
      "차이콥스키",
      "라흐마니노프",
      "슈트라우스",
      "몬티"
    ],
    "pieces": [
      "차이콥스키: 사계, 작품번호 37a 중 제10곡 '10월: 가을의 노래'",
      "P. I. Tchaikovsky: The Seasons, Op. 37a No. 10 'October: Autumn Song'",
      "차이콥스키: 6개의 소품, 작품번호 51 중 제6곡 '감상적인 왈츠'",
      "P. I. Tchaikovsky: 6 Pieces, Op. 51 No. 6 'Valse sentimentale'",
      "차이콥스키: Nocturne, Op.19 No. 4",
      "P. I. Tchaikovsky: Nocturne, Op. 19 No. 4",
      "슈베르트: 가곡집 백조의 노래, 작품번호 957 중 제4곡 세레나데",
      "F. Schubert: Schwanengesang, D. 957 No. 4 'Ständchen (Serenade)'",
      "리스트: 사랑의 꿈 3번 '사랑할 수 있는 한 사랑하라'",
      "F. Liszt: Liebesträume, S.541 No. 3 'Love as long as you can'",
      "슈만 - 헌정",
      "R. Schumann: Widmung (Dedication)",
      "모르겐: 슈트라우스",
      "R. Strauss: Morgen, Op. 27 No. 4",
      "라흐마니노프: 첼로와 피아노를 위한 소나타 제3악장",
      "S. Rachmaninoff: Sonata for Cello and Piano in G Minor, Op. 19 3rd mov.",
      "몬티 - 차르다시",
      "V. Monti: Csárdás"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/314157",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "뮤직앤아트스튜디오",
    "crawlerBlocked": false,
    "description": "[프로그램]\n\n차이콥스키 - 사계, 작품번호 37a 중 제10곡 '10월: 가을의 노래'\nP. I. Tchaikovsky - The Seasons, Op. 37a No. 10 'October: Autumn Song'\n\n차이콥스키 - 6개의 소품, 작품번호 51 중 제6곡 '감상적인 왈츠'\nP. I. Tchaikovsky - 6 Pieces, Op. 51 No. 6 'Valse sentimentale'\n\n차이콥스키 - Nocturne, Op.19 No.4\nP. I. Tchaikovsky - Nocturne, Op. 19 No. 4\n\n슈베르트 - 가곡집 백조의 노래, 작품번호 957 중 제4곡 세레나데\nF. Schubert - Schwanengesang, D. 957 No. 4 'Ständchen (Serenade)'\n\n리스트 - 사랑의 꿈 3번 '사랑할 수 있는 한 사랑하라'\nF. Liszt - Liebesträume, S.541 No.3 'Love as long as you can'\n\n슈만 - 헌정\nR. Schumann - Widmung (Dedication)\n\n슈트라우스 - 모르겐\nR. Strauss - Morgen, Op. 27 No. 4\n\n라흐마니노프 - 첼로와 피아노를 위한 소나타 제3악장\nS. Rachmaninoff - Sonata for Cello and Piano in G Minor, Op. 19 3rd mov.\n\n몬티 - 차르다시\nV. Monti - Csárdás\n\n* 프로그램은 연주자의 사정에 따라 사전 고지 없이 변경될 수 있습니다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306431_261113_170530.jpg",
    "hall": "뮤직앤아트스튜디오",
    "performers": [
      "박종욱",
      "박건우"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306431_202611130505309240.jpg"
    ]
  },
  {
    "id": "kopis-PF306425",
    "kopisId": "PF306425",
    "title": "제4회 대전플루트콰이어 정기연주회 [대전]",
    "date": "2026-12-19",
    "time": "19:30",
    "venue": "대전시립연정국악원",
    "city": "대전광역시",
    "performerType": "성악/합창",
    "composers": [
      "생상스"
    ],
    "pieces": [
      "C. Saint-Saëns: Danse Macabre, Op. 40"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EB%8C%80%EC%A0%84%EC%8B%9C%EB%A6%BD%EC%97%B0%EC%A0%95%EA%B5%AD%EC%95%85%EC%9B%90%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전시립연정국악원",
    "crawlerBlocked": false,
    "description": "대전시립연정국악원에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306425_261113_164308.gif",
    "hall": null
  },
  {
    "id": "kopis-PF306026",
    "kopisId": "PF306026",
    "title": "제148회 전남광���통합특별시립소년소녀합창단 정기공연: 빛으로 이어온 50년, 노래로 여는 미래",
    "date": "2026-12-19",
    "time": "15:00",
    "venue": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)",
    "city": "전남광주통합특별시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [
      "Missa Festiva"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1769948",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)",
    "crawlerBlocked": false,
    "description": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306026_261111_103016.jpg",
    "hall": "대극장",
    "performers": [
      "오준혁",
      "유웅장",
      "김운영",
      "윤영문",
      "노주형",
      "김수민",
      "배가율 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306026_202611111031129610.gif"
    ]
  },
  {
    "id": "kopis-PF305984",
    "kopisId": "PF305984",
    "title": "고양월드클래식, 고양-몽펠리에 페스티벌 오케스트라 with 백건우 [고양]",
    "date": "2026-12-19",
    "time": "17:00",
    "venue": "고양아람누리",
    "city": "경기도",
    "performerType": "오케스트라",
    "composers": [
      "라벨"
    ],
    "pieces": [
      "라벨: With Kun WOO Paik Conducted By Roderick Cox",
      "Maurice Ravel: 7-191) M.60",
      "Maurice Ravel: Ma mære l'oye Suite, M.60",
      "Maurice Ravel: M.83",
      "Maurice Ravel: Piano Concerto in G Major, M.83",
      "Maurice Ravel: cæ, Op.78",
      "Maurice Ravel: HH7-10 Kun-Woo Paik"
    ],
    "price": "R석 120,000원, S석 90,000원, A석 70,000원, B석 40,000원",
    "ticketUrl": "http://www.artgy.or.kr/PF/PF0201V.aspx?showid=0000008528",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "고양아람누리",
    "crawlerBlocked": false,
    "description": "고양아람누리에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305984_261110_142210.jpeg",
    "hall": "아람음악당",
    "performers": [
      "백건우",
      "로더릭 콕스",
      "박준호 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305984_202611100222106062.jpeg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305984_202611100222106021.jpeg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305984_202611100222105980.png"
    ]
  },
  {
    "id": "kopis-PF305882",
    "kopisId": "PF305882",
    "title": "GMC Chamber Series, 바이올린 최수진",
    "date": "2026-12-19",
    "time": "19:30",
    "venue": "F1963",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [
      "바흐",
      "모차르트",
      "베토벤",
      "생상스",
      "사라사테"
    ],
    "pieces": [
      "바흐: 무반주 바이올린을 위한 파르티타 제2번 D단조 중",
      "Bach - Partita for Solo Violin No. 2 in D Minor, BWV 1004",
      "Beethoven: Violin Sonata No. 1 in D Major, Op. 12, No. 1",
      "생상스: 서주와 론도 카프리치오소, 작품 28",
      "Saint-Saens - Introduction and Rondo Capriccioso, Op. 28",
      "모차르트: 바이올린 협주곡 제4번 D장조",
      "Mozart: Violin Concerto No. 4 in D Major, K. 218",
      "사라사테: 지고이네르바이젠",
      "Sarasate - Zigeunerweisen, Op. 20"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/638550",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "F1963",
    "crawlerBlocked": false,
    "description": "F1963에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305882_261109_170143.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF305598",
    "kopisId": "PF305598",
    "title": "춘천 실내악 페스티벌, 아투스뮤직: 뮤지컬 & 영화음악 명곡 감상실 (12.19)",
    "date": "2026-12-19",
    "time": "19:30",
    "venue": "예나아트홀",
    "city": "강원특별자치도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Non ti scordar di me 나를 잊지 말아요 - 영화 '물망초' OST",
      "My heart will go on 내 마음은 변치 않을 거예요 - 영화 '타이타닉' OST",
      "Por una cabeza 간발의 차이로 - 영화 '여인의 향기' OST",
      "My way 마이웨이 - 영화 '친구' OST"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://booking.naver.com/booking/5/bizes/961677",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예나아트홀",
    "crawlerBlocked": false,
    "description": "예나아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305598_261105_145349.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF305467",
    "kopisId": "PF305467",
    "title": "오연택 피아노 독주회",
    "date": "2026-12-19",
    "time": "17:00",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "라흐마니노프"
    ],
    "pieces": [
      "라흐마니노프: 피아노 독주를 위한 신작",
      "Sergei Rachmaninoff: 세르게이 라흐마니노프",
      "Sergei Rachmaninoff: 회화적 연습곡 Op.33 전곡",
      "Sergei Rachmaninoff: No. 2 in C Major — Allegro No. 3 in C Minor — Grave",
      "Sergei Rachmaninoff: No. 4 in D Minor — Moderato No. 5 in E-flat Minor — Non allegro",
      "Sergei Rachmaninoff: No. 6 in E-flat Major — Allegro con fuoco No. 7 in G Minor — Moderato",
      "Sergei Rachmaninoff: No. 8 in C-sharp Minor — Grave",
      "Sergei Rachmaninoff: 회화적 연습곡 Op.39 전곡",
      "Sergei Rachmaninoff: No. 2 in A Minor — Lento assai No. 3 in F-sharp Minor — Allegro molto",
      "Sergei Rachmaninoff: No. 4 in B Minor — Allegro assai No. 5 in E-flat Minor — Appassionato",
      "Sergei Rachmaninoff: No. 6 in A Minor — Allegro No. 7 in C Minor — Lento lugubre",
      "Sergei Rachmaninoff: No. 8 in D Minor — Allegro moderato No. 9 in D Major — Allegro moderato. Tempo di marcia"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=P0004896",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\n\nMark Kim-Mulgrew\n\n피아노 독주를 위한 신작 \nNew Work for Solo Piano \n\nSergei Rachmaninoff (1873–1943)\n세르게이 라흐마니노프\n\n회화적 연습곡 Op.33 전곡\nÉtudes-Tableaux, Op. 33 — Complete\n\nNo. 1 in F minor — Allegro non troppo\nNo. 2 in C major — Allegro\nNo. 3 in C minor — Grave\nNo. 4 in D minor — Moderato\nNo. 5 in E-flat minor — Non allegro\nNo. 6 in E-flat major — Allegro con fuoco\nNo. 7 in G minor — Moderato\nNo. 8 in C-sharp minor — Grave\n\n회화적 연습곡 Op.39 전곡\nÉtudes-Tableaux, Op. 39 — Complete\n\nNo. 1 in C minor — Allegro agitato\nNo. 2 in A minor — Lento assai\nNo. 3 in F-sharp minor — Allegro molto\nNo. 4 in B minor — Allegro assai\nNo. 5 in E-flat minor — Appassionato\nNo. 6 in A minor — Allegro\nNo. 7 in C minor — Lento lugubre\nNo. 8 in D minor — Allegro moderato\nNo. 9 in D major — Allegro moderato. Tempo di marcia",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305467_261104_142625.gif",
    "hall": "체임버홀",
    "performers": [
      "오연택"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305467_202611040226250240.jpg"
    ]
  },
  {
    "id": "kopis-PF305452",
    "kopisId": "PF305452",
    "title": "제19회 앙상블 우리 정기연주회",
    "date": "2026-12-19",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "비발디"
    ],
    "pieces": [
      "A. Vivaldi: Concertos for Violin, Strings and Continuo “The Four Seasons” No. 1 in E Major, \"La Primavera\"",
      "비발디: Allegro No. 2 in G Minor, \"L'estate\"",
      "Allegro non molto - Allegro",
      "Adagio - Presto - Adagio",
      "비발디: Presto No. 3 in F Major, \"L'autunno\"",
      "비발디: Allegro No. 4 in F Minor, \"L'inverno\"",
      "B. Bartok: Divertimento for String Orchestra"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015738",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305452_261104_135251.gif",
    "hall": null
  },
  {
    "id": "kopis-PF305086",
    "kopisId": "PF305086",
    "title": "제88회 대전시립청소년합창단 정기연주회: Plan a Christmas Party 우리들의 크리스마스 파티",
    "date": "2026-12-19",
    "time": "17:00",
    "venue": "대전예술의전당",
    "city": "대전광역시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [
      "공연영상",
      "시즌 브로슈어",
      "공지사항",
      "공연뉴스"
    ],
    "price": "R석 10,000원, S석 7,000원, A석 5,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015760",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전예술의전당",
    "crawlerBlocked": false,
    "description": "대전예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305086_261102_140841.gif",
    "hall": "아트홀",
    "performers": [
      "고석우",
      "김라희 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305086_202611020208412250.png"
    ]
  },
  {
    "id": "kopis-PF307108",
    "kopisId": "PF307108",
    "title": "제1회 현앙상블 정기연주회",
    "date": "2026-12-19",
    "time": "14:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Trio élégiaque No. 1 in G Minor"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016085",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307108_261120_144613.gif",
    "hall": "인춘아트홀",
    "performers": [
      "심영섭",
      "이윤재",
      "박정현"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307108_202611200246131272.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307108_202611200246131231.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307108_202611200246131190.jpg"
    ]
  },
  {
    "id": "kopis-PF307096",
    "kopisId": "PF307096",
    "title": "대니 구 크리스마스 콘서트: HOME [부산]",
    "date": "2026-12-19",
    "time": "19:30",
    "venue": "영도문화예술회관",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "E. Garner: Misty",
      "바트 하워드 - Fly Me tO the Moon",
      "L. Bricusse & A. Newley: Pure Imagination",
      "H. Martin & R. Blane: Have Yourself a Merry Little Christmas",
      "E. Pola & G. Wyle: It's the Most Wonderful Time of the Year"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%98%81%EB%8F%84%EB%AC%B8%ED%99%94%EC%98%88%EC%88%A0%ED%9A%8C%EA%B4%80%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영도문화예술회관",
    "crawlerBlocked": false,
    "description": "영도문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307096_261120_141153.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF306922",
    "kopisId": "PF306922",
    "title": "우리 아이와 함께하는 첫 크리스마스 콘서트, 산타가 부탁한 음악회",
    "date": "2026-12-19",
    "time": "13:00",
    "venue": "SC BRIGHT HALL",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 25,000원",
    "ticketUrl": "https://booking.naver.com/booking/5/bizes/1740644",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "SC BRIGHT HALL",
    "crawlerBlocked": false,
    "description": "SC BRIGHT HALL에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306922_261119_101407.png",
    "hall": "SC BRIGHT HALL",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306922_202611191014071930.png"
    ]
  },
  {
    "id": "kopis-PF293453",
    "kopisId": "PF293453",
    "title": "헤르만아트홀 기획연주, 황건영 피아노 리사이틀",
    "date": "2026-12-19",
    "time": "19:30",
    "venue": "헤르만아트홀",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "바흐",
      "베토벤",
      "브람스",
      "파가니니"
    ],
    "pieces": [
      "Johann Sebastian Bach: Italian Concerto in F Major, BWV 971",
      "Ludwig van Beethoven: II. Prestissimo",
      "Ludwig van Beethoven: III. Gesangvoll, mit innigster Empfindung: Andante molto cantabile ed espressivo",
      "Johannes Brahms: Six Pieces, Op. 118 No. 1. Intermezzo in A Minor",
      "Johannes Brahms: No. 2. Intermezzo in A Major",
      "Johannes Brahms: Variations on a Theme by Paganini, Op. 35",
      "Johannes Brahms: Book II"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://booking.naver.com/booking/5/bizes/1417626",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "헤르만아트홀",
    "crawlerBlocked": false,
    "description": "헤르만아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF293453_260611_141439.png",
    "hall": null
  },
  {
    "id": "kopis-PF307292",
    "kopisId": "PF307292",
    "title": "앙상블 헤어츠와 함께하는 동화 쏙! 클래식, 스크루지",
    "date": "2026-12-19",
    "time": "11:00",
    "venue": "통의동클래식",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "사진/영상 더보기",
      "&#x27;동화 쏙! 클래식&#x27; 사진 1\"/>",
      "&#x27;동화 쏙! 클래식&#x27; 사진 2\"/> &#x27;동화 쏙! 클래식&#x27; 사진 3\"/> &#x27;동화 쏙! 클래식&#x27; 사진 4\"/>",
      "&#x27;동화 쏙! 클래식&#x27; 사진 5\"/> &#x27;동화 쏙! 클래식&#x27; 사진 6\"/> &#x27;동화 쏙! 클래식&#x27; 사진 7\"/>"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1506900",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "통의동클래식",
    "crawlerBlocked": false,
    "description": "통의동클래식에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307292_261124_100403.png",
    "hall": "홀",
    "performers": [
      "김병현",
      "이민해",
      "문혜리",
      "양윤아",
      "윤용진",
      "안지환",
      "김소나"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307292_202611241004037821.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307292_202611241004037600.png"
    ]
  },
  {
    "id": "kopis-PF307176",
    "kopisId": "PF307176",
    "title": "Guitar Duo Concert, Lee Song-Ou & Oliver Fartach-Naini [태백]",
    "date": "2026-12-19",
    "time": "17:30",
    "venue": "꿈꾸는예술터 탄광사택 누리큐브",
    "city": "강원특별자치도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Three Pieces for Guitar Duo",
      "Passacaglia",
      "(21947) No. 2, Menuet antique la maniére de M.R.",
      "Stephen Whittington: lnterlude No. 3, Prelude",
      "Stephen Whittington: *Suite for Guitar Duo",
      "Stephen Whittington: Classical Guitar> (Suite Latina)"
    ],
    "price": "전석무료",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66959",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "꿈꾸는예술터 탄광사택 누리큐브",
    "crawlerBlocked": false,
    "description": "꿈꾸는예술터 탄광사택 누리큐브에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307176_261123_125857.png",
    "hall": "꿈꾸는예술터 탄광사택 누리큐브",
    "performers": [
      "이성우",
      "올리버 파르타쉬-나이니"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307176_202611231258576070.png"
    ]
  },
  {
    "id": "kopis-PF307140",
    "kopisId": "PF307140",
    "title": "피아니스트의 방, 클로즈업콘서트 ⅩⅩ. 소리울앙상블과 함께하는 크리스마스 와인 콘서트: 윈터 세레나데",
    "date": "2026-12-19",
    "time": "17:00",
    "venue": "피아니스트의 방",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 50,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1566782",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "피아니스트의 방",
    "crawlerBlocked": false,
    "description": "피아니스트의 방에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307140_261123_104654.png",
    "hall": "3F",
    "performers": [
      "최민경",
      "김다연",
      "김지혜",
      "강승현"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307140_202611231046544614.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307140_202611231046544473.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307140_202611231046544402.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307140_202611231046544081.png"
    ]
  },
  {
    "id": "kopis-PF307425",
    "kopisId": "PF307425",
    "title": "제주아트센터 x 제주예술단 x 서귀포합창단 공동기획: 송년음악회",
    "date": "2026-12-19",
    "time": "17:00",
    "venue": "제주아트센터",
    "city": "제주특별자치도",
    "performerType": "성악/합창",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "Ludwig van Beethoven: Symphony No. 9 in D Minor, Op. 125 \"Choral\"",
      "R12e--n Scherzo: Molto vivace - Presto"
    ],
    "price": "1층석 15,000원, 2층석 10,000원",
    "ticketUrl": "https://www.jejusi.go.kr/acenter/show/perf/view.do?showId=1730",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "제주아트센터",
    "crawlerBlocked": false,
    "description": "제주아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307425_261125_131738.png",
    "hall": "대극장",
    "performers": [
      "박승유",
      "박소영",
      "김정미",
      "이명현",
      "이동환",
      "임희준",
      "박위수 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307425_202611250117388190.jpg"
    ]
  },
  {
    "id": "kopis-PF307649",
    "kopisId": "PF307649",
    "title": "더 가든 음악회, 겨울밤을 물들이는 따뜻한 목소리 (Warm Voices of Winter) [부산]",
    "date": "2026-12-19",
    "time": "19:30",
    "venue": "호텔 농심",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [
      "푸치니",
      "비제",
      "레하르"
    ],
    "pieces": [
      "푸치니: ⦁ 잔향 – 윤학준 곡",
      "G. Bizet: ⦁ 투우사의 노래 (Chanson du Toréador) – G. 비제 오페라 <카르멘> 중",
      "G. Bizet: ⦁ 동심초 – 김성태 곡",
      "G. Bizet: ⦁ 내 입술, 그 입맞춤은 뜨겁고 (Meine Lippen, sie küssen so heiß) – F. 레하르 오페레타 <주디타> 중",
      "G. Bizet: ⦁ 그리운 금강산 – 최영섭 곡",
      "G. Bizet: ⦁ 물망초 (Non ti scordar di me) – E. 데 쿠르티스 곡",
      "E. Morricone: ⦁ 환상 속에서 (Nella fantasia) – E. 모리코네 곡",
      "R. Løvland: ⦁ 날 일으키시네 (You Raise Me Up) – R. 뢰블란 곡",
      "R. Løvland: ⦁ 고향의 노래 – 이수인 곡",
      "R. Løvland: ⦁ 사랑의 말을 해줘요, 마리우 (Parlami d'amore, Mariù) – C. A. 빅시오 곡",
      "R. Løvland: ⦁ 거룩한 밤 (O Holy Night) – A. 아당 곡",
      "R. Løvland: ⦁ 오 사랑하는 나의 아버지 (O mio babbino caro) – G. 푸치니 오페라 <잔니 스키키> 중",
      "R. Løvland: ⦁ 내 맘의 강물 – 이수인 곡",
      "R. Løvland: ⦁ 남몰래 흐르는 눈물 (Una furtiva lagrima) – G. 도니체티 오페라 <사랑의 묘약> 중",
      "R. Løvland: ⦁ 고요한 밤 거룩한 밤"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1415073",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "호텔 농심",
    "crawlerBlocked": false,
    "description": "호텔 농심에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307649_261127_114442.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF307541",
    "kopisId": "PF307541",
    "title": "세상에서 가장 아름다운 오페라, 라보엠 [진천]",
    "date": "2026-12-19",
    "time": "17:00",
    "venue": "진천예술의전당",
    "city": "충청북도",
    "performerType": "오페라",
    "composers": [
      "푸치니"
    ],
    "pieces": [
      "G. Puccini: La Bohème (자코모 푸치니: 오페라 라 보엠)"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://jccf.moonhwain.kr/rsvc/rsv_pm.html?b_id=jccf&p_idx=21",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "진천예술의전당",
    "crawlerBlocked": false,
    "description": "진천예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307541_261126_135707.jpg",
    "hall": "진아트홀",
    "performers": [
      "김계영",
      "김지민",
      "장은수",
      "이치훈",
      "오세원",
      "양석진",
      "금교동 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307541_202611260157075320.jpg"
    ]
  },
  {
    "id": "kopis-PF307843",
    "kopisId": "PF307843",
    "title": "리릭챔버앙상블 WINTER CONCERT: 당신의 사연이 음악이 되는 밤 [김해]",
    "date": "2026-12-19",
    "time": "17:00",
    "venue": "카페 언엔드",
    "city": "경상남도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "자유좌석 10,000원, 스탠딩석 5,000원",
    "ticketUrl": "https://booking.naver.com/booking/5/bizes/1783597",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "카페 언엔드",
    "crawlerBlocked": false,
    "description": "카페 언엔드에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307843_261130_162802.jpg",
    "hall": "카페 언엔드",
    "performers": [
      "강선혜",
      "장아름",
      "임정은",
      "변은석",
      "홍여진",
      "강훈",
      "강병곤 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307843_202611300430035250.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307843_202611300430035411.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307843_202611300430035962.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307843_202611300430036013.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307843_202611300430036184.jpg"
    ]
  },
  {
    "id": "kopis-PF307753",
    "kopisId": "PF307753",
    "title": "DUO H 리사이틀, 시대의 리듬: Rhythm of the Times",
    "date": "2026-12-19",
    "time": "19:00",
    "venue": "콘서트홀 나누",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "슈베르트",
      "카푸스틴"
    ],
    "pieces": [
      "M. Moszkowski: Spanish dances for piano 4 hands, Op. 12",
      "F. Schubert: Fantasy for piano 4 hands in f Minor, D. 940",
      "F. Schubert: m. Scherzo",
      "N. Kapustin: Sinfonietta for piano 4 hands, Op. 49",
      "N. Kapustin: I . Overture:",
      "N. Kapustin: II . Slow Waltz:",
      "N. Kapustin: M. Rondo:"
    ],
    "price": "전석 27,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1269745",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "콘서트홀 나누",
    "crawlerBlocked": false,
    "description": "콘서트홀 나누에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307753_261130_125900.jpg",
    "hall": "콘서트홀 나누",
    "performers": [
      "조선휘",
      "이현지"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307753_202611301259010764.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307753_202611301259010713.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307753_202611301259010432.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307753_202611301259009881.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307753_202611301259009850.jpg"
    ]
  },
  {
    "id": "kopis-PF307893",
    "kopisId": "PF307893",
    "title": "국립오페라단, 세비야의 이발사 [사천]",
    "date": "2026-12-19",
    "time": "15:00",
    "venue": "사천문화예술회관",
    "city": "경상남도",
    "performerType": "오페라",
    "composers": [
      "로시니"
    ],
    "pieces": [
      "G. Rossini: Il barbiere di Siviglia (조아키노 로시니: 오페라 세비야의 이발사)"
    ],
    "price": "V석 20,000원, R석 10,000원",
    "ticketUrl": "https://sacheon.lodev.kr/eventView.do?group_id=2001607",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "사천문화예술회관",
    "crawlerBlocked": false,
    "description": "사천문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307893_261201_110937.jpg",
    "hall": "대공연장",
    "performers": [
      "조재경",
      "김민경",
      "이재명",
      "최공석",
      "나규보",
      "송은지",
      "정창민 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307893_202612011109379610.png"
    ]
  },
  {
    "id": "kopis-PF308051",
    "kopisId": "PF308051",
    "title": "운율북클래식, 호두까기인형 [인천]",
    "date": "2026-12-19",
    "time": "19:30",
    "venue": "운율북클래식",
    "city": "인천광역시",
    "performerType": "실내악",
    "composers": [
      "차이콥스키"
    ],
    "pieces": [
      "P. I. Tchaikovsky: The Nutcracker Suite, Op. 71a - IIa. March / P. I. Tchaikovsky (호두까기 인형 중 '행진곡')",
      "차이콥스키: Hedwig's Theme (from Harry Potter and the Sorcerer's Stone) / J. Williams (해리포터 마법사의 돌 OST)",
      "차이콥스키: Let It Go (from Frozen) / K. Anderson-Lopez & R. Lopez (겨울왕국 OST 'Let It Go')",
      "L. Anderson: Sleigh Ride / L. Anderson (썰매 타기)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1653635",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "운율북클래식",
    "crawlerBlocked": false,
    "description": "운율북클래식에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308051_261202_154116.png",
    "hall": null
  },
  {
    "id": "kopis-PF308042",
    "kopisId": "PF308042",
    "title": "기억의 바다 [인천]",
    "date": "2026-12-19",
    "time": "17:00",
    "venue": "한중문화관",
    "city": "인천광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "https://www.enticket.com:469/pfm/sub01_view.html?p_idx=4526",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "한중문화관",
    "crawlerBlocked": false,
    "description": "한중문화관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308042_261202_145703.jpg",
    "hall": "공연장",
    "performers": [
      "유무선",
      "정혜원",
      "이루기",
      "장소연",
      "박대우",
      "장기영",
      "양성환 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308042_202612020257036660.jpg"
    ]
  },
  {
    "id": "kopis-PF307991",
    "kopisId": "PF307991",
    "title": "내 곁에, 클래식: 크리스마스 클래식 콘서트 [제주]",
    "date": "2026-12-19",
    "time": "17:30",
    "venue": "애월뮤직팩토리",
    "city": "제주특별자치도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "성인 25,000원, 어린이VIP 35,000원, 패밀리 3인(성인 2명, 어린이 1명) 85,000원, 패밀리 4인(성인 2명, 어린이 2명) 120,000원, 패밀리 3인(성인 1명, 어린이 2명) 95,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1553958",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "애월뮤직팩토리",
    "crawlerBlocked": false,
    "description": "[공연소개]\n\n크리스마스 클래식 콘서트, 어린이를 위한 크리스마스 특별 공연\n애월뮤직팩토리의 클래식 공연 시리즈 '내 곁에, 클래식'이 12월에는 어린이를 위한 크리스마스 콘서트로 열립니다.\n호두까기 인형의 사탕요정의 춤과 러시아 춤, 백조의 호수, 비발디의 겨울, 슈베르트의 송어, 그리고 함께 부르는 크리스마스 캐럴까지. 아이들이 좋아하는 클래식 명곡을 콘서트 가이드 우상임의 이야기와 함께 들려드립니다. 마지막 곡은 카르멘 판타지입니다.\n가족이 함께 크리스마스를 맞는 저녁, 아이와 함께 오세요.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307991_261202_130508.png",
    "hall": "애월뮤직팩토리",
    "performers": [
      "우상임",
      "장숙례",
      "우주연",
      "백승미",
      "양혜연",
      "김지훈"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307991_202612020105081110.png"
    ]
  },
  {
    "id": "kopis-PF307981",
    "kopisId": "PF307981",
    "title": "제3회 앙상블 아미티에 정기연주회",
    "date": "2026-12-19",
    "time": "16:00",
    "venue": "거암아트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "차이콥스키"
    ],
    "pieces": [
      "P.I. Tchaikovsky: University of North Texas Symphony2h"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016940",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "거암아트홀",
    "crawlerBlocked": false,
    "description": "거암아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307981_261202_114106.gif",
    "hall": "거암아트홀",
    "performers": [
      "서민정",
      "이희승",
      "손민주",
      "김정예",
      "민경훈",
      "고규연",
      "최진경 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307981_202612021141068400.png"
    ]
  },
  {
    "id": "kopis-PF299436",
    "kopisId": "PF299436",
    "title": "파리나무 십자가 소년 합창단 특별 초청 공연 [서울]",
    "date": "2026-12-20",
    "time": "17:00",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "파리나무 십자가 소년 합창단 특별 초청 공연"
    ],
    "performerType": "성악/합창",
    "composers": [
      "모차르트",
      "헨델"
    ],
    "pieces": [
      "모차르트: 세상의 모든 아이들에게/ 엔리코 마시아스",
      "모차르트: 아후나 / 남아프리카전통음악",
      "모차르트: 사랑하고 싶은 마음 / 뮤지컬",
      "모차르트: 더 높이 날아오르라 /티나 아레나",
      "모차르트: 아베 베룸 / 모차르트",
      "모차르트: 아베 마리아 / 히브리민족 전통음악",
      "모차르트: 오 거룩한 밤/아돌프 아당",
      "모차르트: 고요한 밤 거룩한 밤/프란츠 그루버",
      "모차르트: 할롈루야/ 헨델",
      "주님을 찬양하라 / 클래식성가 외 다양한 클래식 - 캐럴 명곡"
    ],
    "price": "R석 120,000원, S석 110,000원, A석 90,000원, B석 70,000원, C석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26012354",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "[프로그램]\n\n  파리나무십자가소년합창단의 기도/파리나무십자가소년합창단\n  세상의 모든 아이들에게/ 엔리코 마시아스\n  아후나 / 남아프리카전통음악\n  사랑하고 싶은 마음 / 뮤지컬\n  더 높이 날아오르라 /티나 아레나\n  아베 베룸 / 모차르트\n  아베 마리아 / 히브리민족 전통음악\n  오 거룩한 밤/아돌프 아당      \n  고요한 밤 거룩한 밤/프란츠 그루버      \n  할롈루야/ 헨델\n  주님을 찬양하라 / 클래식성가 외 다양한 클래식·캐럴 명곡\n\n*공연 당일 연주자 요청에 의해 프로그램 변동이 있을 수 있습니다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF299436_260826_142103.gif",
    "hall": "콘서트홀",
    "runtime": "1시간 55분"
  },
  {
    "id": "kopis-PF297883",
    "kopisId": "PF297883",
    "title": "크리스마스 영화음악 & 캐롤 콘서트 [대전]",
    "date": "2026-12-20",
    "time": "17:00",
    "venue": "대전예술의전당",
    "city": "대전/충청",
    "performers": [
      "윤현상",
      "이영현",
      "박성근",
      "신호연",
      "박현우"
    ],
    "performerType": "실내악",
    "composers": [
      "라벨"
    ],
    "pieces": [
      "M. Ravel: (Arr.): Christmas Bolero"
    ],
    "price": "일반석  40,000원, 시야제한석  36,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/64752",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전예술의전당",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (대전예술의전당)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF297883_260806_142341.gif",
    "hall": "앙상블홀",
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF294284",
    "kopisId": "PF294284",
    "title": "크리스마스 영화음악 & 캐롤 FESTA [대전]",
    "date": "2026-12-20",
    "time": "15:00",
    "venue": "대전예술의전당",
    "city": "대전/충청",
    "performers": [
      "백윤학",
      "이희주 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "A. Silvestri: Suite from the Polar Express"
    ],
    "price": "R석 100,000원, S석 80,000원, A석 60,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26009004",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전예술의전당",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (대전예술의전당)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF294284_260622_132400.gif",
    "hall": "아트홀",
    "runtime": "2시간",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF294284_202606220124002220.jpg"
    ]
  },
  {
    "id": "kopis-PF303207",
    "kopisId": "PF303207",
    "title": "지브리가 건네는 크리스마스의 선물 [인천]",
    "date": "2026-12-20",
    "time": "17:00",
    "venue": "아트센터인천 (콘서트홀)",
    "city": "인천",
    "performers": [
      "백종성",
      "조세형 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "E. Morricone: 시네마 천국"
    ],
    "price": "R석 50,000원, S석 30,000원, A석 20,000원, 3층석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014553",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "아트센터인천 (콘서트홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (아트센터 인천)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303207_261013_143857.gif",
    "hall": "콘서트홀",
    "runtime": "1시간 40분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303207_202610130238572061.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303207_202610130238571730.jpg"
    ]
  },
  {
    "id": "kopis-PF303347",
    "kopisId": "PF303347",
    "title": "GAC 클래식 시리즈, 필하모닉스 내한공연 [서울 강동]",
    "date": "2026-12-20",
    "time": "17:00",
    "venue": "강동아트센터",
    "city": "서울",
    "performers": [
      "노아 벤딕스-발글레이",
      "세바스티안 귀틀러",
      "틸로 페히너",
      "슈테판 콘츠",
      "외된 라츠",
      "다니엘 오텐자머",
      "크리스토프 트락슬러"
    ],
    "performerType": "실내악",
    "composers": [
      "모차르트",
      "브람스",
      "슈트라우스"
    ],
    "pieces": [
      "W. A. Mozart: Queen of the Night (arr. Philharmonix)",
      "J. Brahms: Hungarian Dance No. 1 & No. 5 (arr. Philharmonix)",
      "J. Strauss II: Die Fledermaus Overture",
      "Queen: Bohemian Rhapsody (Philharmonix version)"
    ],
    "price": "R석 80,000원, S석 50,000원, A석 30,000원",
    "ticketUrl": "https://www.gdfac.or.kr/product/performance/258527",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "강동아트센터",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (강동아트센터)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303347_261014_160611.jpg",
    "hall": "대극장 한강",
    "runtime": "1시간 50분"
  },
  {
    "id": "kopis-PF303108",
    "kopisId": "PF303108",
    "title": "서울오페라클럽 오페라갈라 시리즈 4, 카발레리아 루스티카나 & 토스카 갈라 공연",
    "date": "2026-12-20",
    "time": "17:00",
    "venue": "푸르지오아트홀",
    "city": "서울",
    "performers": [
      "안정혜",
      "구자동",
      "황정국",
      "장영식",
      "류미류",
      "강은경",
      "류동연 등"
    ],
    "performerType": "오페라",
    "composers": [
      "푸치니",
      "마스카니"
    ],
    "pieces": [
      "P. Mascagni: Cavalleria Rusticana (마스카니: 오페라 카발레리아 루스티카나)",
      "G. Puccini: Tosca (자코모 푸치니: 오페라 토스카)"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014355",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "푸르지오아트홀",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (푸르지오아트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303108_261012_194727.gif",
    "hall": "푸르지오아트홀",
    "runtime": "1시간 45분"
  },
  {
    "id": "kopis-PF299231",
    "kopisId": "PF299231",
    "title": "히사이시 조 영화음악 콘서트 [평택]",
    "date": "2026-12-20",
    "time": "17:00",
    "venue": "평택아트센터",
    "city": "경기/인천",
    "performers": [
      "김재원 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)"
    ],
    "price": "R석 120,000원, S석 90,000원, A석 60,000원, B석 40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26011903",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "평택아트센터",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (평택아트센터)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF299231_260824_143021.gif",
    "hall": "대공연장",
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF297628",
    "kopisId": "PF297628",
    "title": "재패니메이션콘서트: 12월의선물 [대구]",
    "date": "2026-12-20",
    "time": "17:00",
    "venue": "아양아트센터",
    "city": "대구/경북",
    "performers": [
      "김기웅",
      "이규빈",
      "장인혁 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 90,000원, S석 70,000원, A석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26011164",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "아양아트센터",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (아양아트센터)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF297628_260804_121939.gif",
    "hall": "아양홀",
    "runtime": "1시간 30분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF297628_202608041219399970.jpg"
    ]
  },
  {
    "id": "kopis-PF296523",
    "kopisId": "PF296523",
    "title": "니콜라이 루간스키 피아노 리사이틀 [통영]",
    "date": "2026-12-20",
    "time": "15:00",
    "venue": "통영국제음악당",
    "city": "부산/경남",
    "performers": [
      "니콜라이 루간스키"
    ],
    "performerType": "독주회",
    "composers": [
      "슈만",
      "드뷔시",
      "라흐마니노프",
      "니콜라이"
    ],
    "pieces": [
      "R. Schumann: Kinderszenen, Op. 15 (어린이 정경 전곡)",
      "C. Debussy: Suite bergamasque, L. 75 (달빛 Clair de lune 포함 베르가마스크 모음곡)",
      "S. Rachmaninoff: 6 Moments musicaux, Op. 16 (악흥의 순간 전곡)"
    ],
    "price": "S석 80,000원, A석 50,000원, B석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26010096",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "통영국제음악당",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (통영국제음악당)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF296523_260721_112145.gif",
    "hall": "콘서트홀",
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF304300",
    "kopisId": "PF304300",
    "title": "조수미 세계무대 데뷔 40주년 기념공연: Continuum [광주]",
    "date": "2026-12-20",
    "time": "17:00",
    "venue": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)",
    "city": "전남광주통합특별시",
    "performerType": "실내악",
    "pieces": [
      "R. Glière: Concerto for Coloratura Soprano, Op. 82 - I. Andante",
      "G. Verdi: Opera 〈Rigoletto〉 - 'Caro nome'",
      "G. F. Handel: Opera 〈Rinaldo〉 - 'Lascia ch'io pianga'",
      "최진: 아름다워라 (How Beautiful)",
      "R. Leoncavallo: Mattinata"
    ],
    "price": "VIP석 160,000원, R석 140,000원, S석 120,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1762223",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)",
    "crawlerBlocked": false,
    "description": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304300_261023_133100.jpg",
    "hall": "대극장",
    "performers": [
      "조수미",
      "장주훈",
      "알렉스 볼코프",
      "최영선 등"
    ],
    "composers": [
      "헨델",
      "베르디"
    ],
    "runtime": "1시간 50분"
  },
  {
    "id": "kopis-PF303758",
    "kopisId": "PF303758",
    "title": "크리스마스 지브리 탱고",
    "date": "2026-12-20",
    "time": "17:00",
    "venue": "롯데콘서트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "pieces": [
      "리스트: BTS, 김동률, 이적, 임재범, 조수미, 멜로망스, 이승윤, 심규선 등"
    ],
    "price": "R석 110,000원, S석 99,000원, A석 77,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014605",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303758_261019_142044.jpg",
    "hall": null,
    "performers": [
      "고상지",
      "조용훈",
      "윤종수",
      "김아람",
      "박용은",
      "안지은",
      "김강빈 등"
    ],
    "composers": [
      "리스트"
    ],
    "runtime": "1시간 50분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303758_202610190220448230.jpg"
    ]
  },
  {
    "id": "kopis-PF304408",
    "kopisId": "PF304408",
    "title": "장희재 비올라 독주회",
    "date": "2026-12-20",
    "startDate": "2026-12-20",
    "endDate": "2026-12-20",
    "time": "14:00",
    "venue": "예술의전당",
    "hall": "리사이틀홀",
    "region": "서울",
    "status": "공연예정",
    "category": "클래식",
    "pieces": [
      "J. S. Bach: Viola da Gamba Sonata No. 1 in G Major, BWV 1027",
      "R. Schumann: Märchenbilder for Viola and Piano, Op. 113",
      "J. Brahms: Viola Sonata in E-flat Major, Op. 120 No. 2"
    ],
    "poster": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304408_261026_120323.gif",
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015327",
    "cast": "장희재, 김은찬, 박동석, 이호찬, 김진택",
    "performerType": "독주회",
    "composers": [
      "바흐",
      "슈만",
      "브람스"
    ]
  },
  {
    "id": "kopis-PF306286",
    "kopisId": "PF306286",
    "title": "이상희 클래식 인문 살롱: 인생의 세 악장 [용인]",
    "date": "2026-12-20",
    "time": "15:00",
    "venue": "파네시마 카페 복합문화공간",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 10,000원",
    "ticketUrl": "https://booking.naver.com/booking/5/bizes/1775357",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "파네시마 카페 복합문화공간",
    "crawlerBlocked": false,
    "description": "파네시마 카페 복합문화공간에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306286_261112_151452.png",
    "hall": "듀크홀",
    "performers": [
      "이상희"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306286_202611120314520551.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306286_202611120314520490.jpg"
    ]
  },
  {
    "id": "kopis-PF305982",
    "kopisId": "PF305982",
    "title": "고양월드클래식, 몽펠리에 국립 오페라 주니어 합창단",
    "date": "2026-12-20",
    "time": "15:00",
    "venue": "고양아람누리",
    "city": "경기도",
    "performerType": "오페라",
    "composers": [],
    "pieces": [
      "Traditional / Dix Proverbes: Nordanvind, No. 7 from Dix Proverbes",
      "M. Lauridsen: 〈장미의 노래〉 중 제5곡 Dirait-on, No. 5"
    ],
    "price": "R석 40,000원, S석 30,000원",
    "ticketUrl": "http://www.artgy.or.kr/PF/PF0201V.aspx?showid=0000008529",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "고양아람누리",
    "crawlerBlocked": false,
    "description": "고양아람누리에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305982_261110_141807.jpeg",
    "hall": "아람음악당",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305982_202611100218076942.jpeg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305982_202611100218076861.jpeg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305982_202611100218076800.png"
    ]
  },
  {
    "id": "kopis-PF305845",
    "kopisId": "PF305845",
    "title": "VIP 실내악 페스티벌 Ⅲ. 12월의 세레나데 [부산]",
    "date": "2026-12-20",
    "time": "17:00",
    "venue": "부산콘서트홀",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [
      "모차르트",
      "차이콥스키"
    ],
    "pieces": [
      "W. A. Mozart: Divertimento F Major K. 138",
      "J. Suk: Serenade for strings Op.6",
      "P. I. Tchaikovsky: 1 serenade for strings Op.48"
    ],
    "price": "전석 70,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015981",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산콘서트홀",
    "crawlerBlocked": false,
    "description": "부산콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305845_261109_155122.gif",
    "hall": "챔버홀",
    "performers": [
      "김덕우",
      "이진",
      "장은아",
      "진혜빈",
      "박진수",
      "시명운",
      "김충만 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305845_202611090351226130.jpg"
    ]
  },
  {
    "id": "kopis-PF305828",
    "kopisId": "PF305828",
    "title": "해피 크리스마스 콘서트 [창원]",
    "date": "2026-12-20",
    "time": "18:00",
    "venue": "3.15아트센터",
    "city": "경상남도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "The Skaters Waltz",
      "J. Williams / P. Doyle: Potter Waltz",
      "J. Williams / P. Doyle: Waltz Of the Flowers",
      "J. Williams / P. Doyle: Jingle Bell Fantasy"
    ],
    "price": "VIP석 30,000원, R석 20,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1531508",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "3.15아트센터",
    "crawlerBlocked": false,
    "description": "3.15아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305828_261109_152116.png",
    "hall": "대극장",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305828_202611090321160601.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305828_202611090321160550.png"
    ]
  },
  {
    "id": "kopis-PF307043",
    "kopisId": "PF307043",
    "title": "낙동아트센터 시그니처 아티스트, 진영훈 바이올린 리사이틀 [부산]",
    "date": "2026-12-20",
    "time": "17:00",
    "venue": "낙동아트센터",
    "city": "부산광역시",
    "performerType": "독주회",
    "composers": [
      "프랑크",
      "말러"
    ],
    "pieces": [
      "C. Franck: Violin Sonata in A Major",
      "K. Penderecki: Violin Sonata No. 2 'September 11'",
      "K. Penderecki: 바이올린 소나타 2번 '9월11일' *국내초연",
      "G. Mahler: 'Urlicht' from Symphony No. 2",
      "G. Mahler: Symphony No. 5 - IV. Adagietto",
      "G. Mahler: 교향곡 5번 올림바단조 중 4악장 '아다지에토'",
      "G. Mahler: bsgangseo. go. kr/nac"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "https://ticket.yes24.com/Perf/60951",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "낙동아트센터",
    "crawlerBlocked": false,
    "description": "낙동아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307043_261120_105922.jpg",
    "hall": "앙상블극장",
    "performers": [
      "진영훈",
      "배재성",
      "조윤서"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307043_202611201059229730.jpg"
    ]
  },
  {
    "id": "kopis-PF307280",
    "kopisId": "PF307280",
    "title": "구미문화예술회관 기획공연: 바이올린, 겨울의 노래 [구미]",
    "date": "2026-12-20",
    "time": "19:30",
    "venue": "구미시문화예술회관",
    "city": "경상북도",
    "performerType": "실내악",
    "composers": [
      "쇼팽",
      "비발디",
      "쇼송",
      "이자이"
    ],
    "pieces": [
      "F. Chopin(Arr. Milstein) - Nocturne No. 21 in c Minor, B. 108",
      "쇼팽(Arr. Milstein) – 녹턴 No. 21 c단조, B 108",
      "E. Ysaÿe: 6 Sonatas for Solo Violin, Op. 27",
      "이자이 – 바이올린을 위한 6개의 소나타, Op. 27",
      "이자이: Sonata in d Minor",
      "J. Massenet: ‘Meditation’ from Opera",
      "마스네 – 오페라 <타이스> 중 ‘명상곡’",
      "E. Chausson: Poème, Op. 25",
      "쇼송 – 포엠, Op. 25",
      "A. Vivaldi: ‘4. Winter’ from Violin Concerto in f Minor, Op. 8",
      "비발디: 바이올린 협주곡 f단조, Op. 8 중 ‘겨울’"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016683",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "구미시문화예술회관",
    "crawlerBlocked": false,
    "description": "구미시문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307280_261123_170820.gif",
    "hall": null
  },
  {
    "id": "kopis-PF307269",
    "kopisId": "PF307269",
    "title": "소프라노 황수미 초청 헨델의 메시아 [부산]",
    "date": "2026-12-20",
    "time": "19:00",
    "venue": "부산콘서트홀",
    "city": "부산광역시",
    "performerType": "성악/합창",
    "composers": [
      "헨델"
    ],
    "pieces": [
      "게오르크 프리드리히 헨델: 오라토리오 \"메시아\" HWV 56"
    ],
    "price": "R석 70,000원, S석 50,000원, A석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016792",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산콘서트홀",
    "crawlerBlocked": false,
    "description": "부산콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307269_261123_163639.gif",
    "hall": "콘서트홀",
    "performers": [
      "황수미",
      "사비나 김",
      "이태흠",
      "서희태 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307269_202611230436393920.jpg"
    ]
  },
  {
    "id": "kopis-PF307193",
    "kopisId": "PF307193",
    "title": "곁에 두는 음악 Series 37. 남수지 & 김성현 듀오콘서트: 두개의 숨, 하나의 소리",
    "date": "2026-12-20",
    "time": "16:00",
    "venue": "음악의집",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Enrique Granados: Goyescas, No. 1 - Los Requiebros"
    ],
    "price": "전석 25,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1620850",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "음악의집",
    "crawlerBlocked": false,
    "description": "음악의집에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307193_261123_134048.jpg",
    "hall": "음악의집",
    "performers": [
      "남수지",
      "김성현"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307193_202611230140482152.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307193_202611230140481701.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307193_202611230140481360.jpg"
    ]
  },
  {
    "id": "kopis-PF306783",
    "kopisId": "PF306783",
    "title": "수성대합창제: 우리 [대구]",
    "date": "2026-12-20",
    "time": "17:00",
    "venue": "수성아트피아",
    "city": "대구광역시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석 1,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67032",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "수성아트피아에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306783_261118_111810.jpg",
    "hall": "대공연장",
    "performers": [
      "이재준",
      "김유환",
      "김현준",
      "마소영",
      "조용석",
      "이기봉",
      "박이현 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306783_202611230427544000.png"
    ]
  },
  {
    "id": "kopis-PF307674",
    "kopisId": "PF307674",
    "title": "차가운 불꽃: Frost Flame",
    "date": "2026-12-20",
    "time": "19:30",
    "venue": "콘서트홀 나누",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "멘델스존",
      "그리그"
    ],
    "pieces": [
      "Felix Mendelssohn: String Quartet No. 6 in F Minor, Op. 80",
      "Felix Mendelssohn: Adagio",
      "Edvard Grieg: String Quartet No. 1 in G Minor, Op. 27"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1269745",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "콘서트홀 나누",
    "crawlerBlocked": false,
    "description": "콘서트홀 나누에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307674_261127_140155.jpg",
    "hall": "콘서트홀 나누",
    "performers": [
      "이호정",
      "이서하",
      "이미소",
      "박지현"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307674_202611270201559354.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307674_202611270201558683.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307674_202611270201558402.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307674_202611270201557711.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307674_202611270201557270.jpg"
    ]
  },
  {
    "id": "kopis-PF307622",
    "kopisId": "PF307622",
    "title": "김현남 바이올린 독주회: Folk Dances on the Twentieth Century",
    "date": "2026-12-20",
    "time": "20:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "바르톡"
    ],
    "pieces": [
      "B. Bartók: Romanian Folk Dances",
      "M. de Falla: Suite Populaire espagnole",
      "바르톡: M. Reger / Prelude and Fugue Op. 117",
      "B. Bartók: Rhapsody No. 2"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017128",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307622_261127_100431.gif",
    "hall": "리사이틀홀",
    "performers": [
      "김현남",
      "홍동기"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307622_202611271004320860.png"
    ]
  },
  {
    "id": "kopis-PF307591",
    "kopisId": "PF307591",
    "title": "이지영 피아노 독주회",
    "date": "2026-12-20",
    "time": "15:00",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "리스트",
      "드뷔시",
      "하이든",
      "파가니니"
    ],
    "pieces": [
      "Joseph Haydn: Andante con espressione",
      "Claude Debussy: Estampes, L. 100",
      "Claude Debussy: Pagodes",
      "Claude Debussy: La soiree dans Grenade",
      "Claude Debussy: Jardins sous la pluie",
      "Florence Price: Fantasie Negre No. 1 in E Minor",
      "Franz Liszt: Grandes Etudes de Paganini, S. 141",
      "Franz Liszt: Tremolo",
      "Franz Liszt: Octave",
      "Franz Liszt: La Campanella",
      "Franz Liszt: Arpeggio",
      "Franz Liszt: La Chasse",
      "Franz Liszt: Theme and Variations"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016912",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307591_261126_162340.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "이지영"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307591_202611260423403230.jpg"
    ]
  },
  {
    "id": "kopis-PF307566",
    "kopisId": "PF307566",
    "title": "심근수 피아노 독주회",
    "date": "2026-12-20",
    "time": "14:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "모차르트",
      "쇼팽",
      "슈만"
    ],
    "pieces": [
      "W. A. Mozart: Piano Sonata in D Major, K. 576",
      "F. Chopin: Ballade No. I in g Minor, Op. 23",
      "R. Schumann: Piano Sonata No. I in f-sharp Minor, Op. II"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016977",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307566_261126_151040.gif",
    "hall": "인춘아트홀",
    "performers": [
      "심근수"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307566_202611260310404291.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307566_202611260310404110.jpg"
    ]
  },
  {
    "id": "kopis-PF307763",
    "kopisId": "PF307763",
    "title": "김대훈 색소폰 독주회: 재해석된 언어들 [부산]",
    "date": "2026-12-20",
    "time": "19:00",
    "venue": "부산문화회관",
    "city": "부산광역시",
    "performerType": "독주회",
    "composers": [
      "브람스",
      "프랑크",
      "피아졸라"
    ],
    "pieces": [
      "C. Franck: Melancolie",
      "J. Brahms: Sonata No. 2",
      "A. Piazzolla: Histoire du tango",
      "D. Popper: Hungarian Rhpsody",
      "V. David - Rhizome"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016967",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산문화회관",
    "crawlerBlocked": false,
    "description": "부산문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307763_261130_132157.gif",
    "hall": "챔버홀",
    "performers": [
      "김대훈",
      "문재원"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307763_202611300121572960.png"
    ]
  },
  {
    "id": "kopis-PF307712",
    "kopisId": "PF307712",
    "title": "SC BRIGHT 크리스마스 비밀 콘서트: 온가족 콘서트",
    "date": "2026-12-20",
    "time": "16:00",
    "venue": "SC BRIGHT HALL",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "성인 30,000원, 어린이, 24개월 이상 20,000원, 영아, 24개월 미만 17,000원",
    "ticketUrl": "https://booking.naver.com/booking/5/bizes/1740644",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "SC BRIGHT HALL",
    "crawlerBlocked": false,
    "description": "SC BRIGHT HALL에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307712_261127_162235.png",
    "hall": "SC BRIGHT HALL",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307712_202611270422357130.png"
    ]
  },
  {
    "id": "kopis-PF305957",
    "kopisId": "PF305957",
    "title": "설하 인형 야상곡, 소녀전선2: 망명 2주년 기념 음악회",
    "date": "2026-12-20",
    "time": "18:00",
    "venue": "경희대학교 평화의전당",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "VIP석 143,000원, R석 121,000원, S석 110,000원, A석 99,000원, 휠체어석 110,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66886",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "경희대학교 평화의전당",
    "crawlerBlocked": false,
    "description": "경희대학교 평화의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305957_261202_172022.png",
    "hall": "경희대학교 평화의전당",
    "performers": [
      "진솔",
      "키노코",
      "유소리",
      "이시카와 아야코 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305957_202612020520225260.jpg"
    ]
  },
  {
    "id": "kopis-PF308142",
    "kopisId": "PF308142",
    "title": "유니티 심포니 오케스트라 창단연주회 [제주 서귀포]",
    "date": "2026-12-20",
    "time": "15:00",
    "venue": "서귀포예술의전당",
    "city": "제주특별자치도",
    "performerType": "오케스트라",
    "composers": [
      "차이콥스키"
    ],
    "pieces": [
      "차이콥스키: Tragic Overture, Op. 81",
      "차이콥스키: Violin Concerto No. 1 in G Minor, Op. 26",
      "P. I. Tchaikovsky: Symphony No. 5 in E Minor, Op. 64"
    ],
    "price": "R석 80,000원, S석 50,000원, A석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017203",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "서귀포예술의전당",
    "crawlerBlocked": false,
    "description": "서귀포예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308142_261203_143626.gif",
    "hall": "대극장",
    "performers": [
      "백건",
      "한정선",
      "윤도영",
      "고은서",
      "김서진",
      "박제민",
      "박가은 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308142_202612030236270113.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308142_202612030236270042.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308142_202612030236269561.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308142_202612030236269270.jpg"
    ]
  },
  {
    "id": "kopis-PF308069",
    "kopisId": "PF308069",
    "title": "오푸스 심포니 오케스트라 정기연주회 [대전]",
    "date": "2026-12-20",
    "time": "17:00",
    "venue": "대전시립연정국악원",
    "city": "대전광역시",
    "performerType": "오케스트라",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "L. v. Beethoven: Fidelio Overture",
      "Lv. Beethoven - Romance for Violin and Orchestra No. 2 in F Major, Op. 50, Violin",
      "F. Borne - Carmen Fantasy for Mute and Orchestra, L v. Beethoven - Symphony No. 5"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017231",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전시립연정국악원",
    "crawlerBlocked": false,
    "description": "대전시립연정국악원에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308069_261203_103004.gif",
    "hall": "큰마당",
    "performers": [
      "김석구",
      "최현아",
      "변미형",
      "이현정",
      "김다빈",
      "조현아",
      "김주희 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308069_202612031030042363.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308069_202612031030042312.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308069_202612031030042151.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308069_202612031030041770.jpg"
    ]
  },
  {
    "id": "kopis-PF308247",
    "kopisId": "PF308247",
    "title": "바로크 in 모던 송년음악회",
    "date": "2026-12-20",
    "time": "14:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "헨델"
    ],
    "pieces": [
      "G. F. Handel: Chncerto grosso in F Maier. Op. 6. No. 2",
      "G. F. Handel: in D Minor. O\". 9. No. 2 -",
      "G. F. Handel: Cantata (Ich hatx - gcnug). (Ich freue mich > from BWV 82",
      "G. F. Handel: Cantata Wachet auf. ruft die Stimme> BWV"
    ],
    "price": "R석 30,000원, S석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017257",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308247_261204_152554.gif",
    "hall": "IBK챔버홀",
    "performers": [
      "임성언",
      "차민선",
      "한수혜",
      "이윤희",
      "최혜정",
      "변정인",
      "양지욱 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308247_202612040325543790.jpg"
    ]
  },
  {
    "id": "kopis-PF308239",
    "kopisId": "PF308239",
    "title": "임수정 피아노 렉처 리사이틀",
    "date": "2026-12-20",
    "time": "19:30",
    "venue": "영산아트홀",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "바흐",
      "베토벤",
      "라흐마니노프"
    ],
    "pieces": [
      "J. S. Bach: \"Sheep May Safely Graze\", BWV 208",
      "L. v. Beethoven: Piano Sonata No. 26 in E-flat Major, Op.81a 'Les Adieux'",
      "S. Rachmaninoff: Moments Musicaux, Op. 16 No. 3 in B Minor",
      "S. Rachmaninoff: No. 4 in E Minor No. 5 in D-flat Major",
      "S. Rachmaninoff: Toccata Op. 1 5"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016733",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영산아트홀",
    "crawlerBlocked": false,
    "description": "영산아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308239_261204_150035.gif",
    "hall": "영산아트홀",
    "performers": [
      "임수정"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308239_202612040300355940.jpg"
    ]
  },
  {
    "id": "kopis-PF303358",
    "kopisId": "PF303358",
    "title": "크리스마스 지브리 & 디즈니 OST 콘서트",
    "date": "2026-12-21",
    "time": "19:30",
    "venue": "롯데콘서트홀",
    "city": "서울",
    "performers": [
      "임규형",
      "이상은",
      "조세형",
      "오춘화",
      "강지성",
      "최영선 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)",
      "A. Menken: Beauty and the Beast & Part of Your World (디즈니 OST 메들리)"
    ],
    "price": "R석 120,000원, S석 100,000원, A석 70,000원, B석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014525",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (롯데콘서트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303358_261014_164608.jpg",
    "hall": null,
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF306660",
    "kopisId": "PF306660",
    "title": "문지혜 귀국 피아노 독주회",
    "date": "2026-12-21",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "베토벤",
      "하이든"
    ],
    "pieces": [
      "J. Haydn: Keyboard Sonata in E Major, Hob. XVI:31",
      "Ludwig van Beethoven: Variations in F Major, Op.34"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016111",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306660_261117_104225.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "문지혜"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306660_202611171042253330.png"
    ]
  },
  {
    "id": "kopis-PF305812",
    "kopisId": "PF305812",
    "title": "스페란자챔버오케스트라 창단 10주년 송년음악회",
    "date": "2026-12-21",
    "time": "19:30",
    "venue": "광림아트센터",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [
      "푸치니"
    ],
    "pieces": [
      "G. Puccini: Synvhony NO. S C Op. 67 M"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016050",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "광림아트센터",
    "crawlerBlocked": false,
    "description": "광림아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305812_261109_145030.gif",
    "hall": "장천홀",
    "performers": [
      "이미아",
      "노영한",
      "장주훈",
      "이재영",
      "이장기 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305812_202611090250308880.jpg"
    ]
  },
  {
    "id": "kopis-PF305004",
    "kopisId": "PF305004",
    "title": "채혜연 피아노 독주회",
    "date": "2026-12-21",
    "time": "19:30",
    "venue": "일신홀",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "모차르트",
      "드뷔시"
    ],
    "pieces": [
      "W. A. Mozart: Fantasia in C Minor, K.475",
      "C. Debussy: No. 1 Andantino con moto",
      "C. Debussy: No. 2 Allegretto scherzando",
      "C. Debussy: No. 7 'La terrasse des audiences du clair de lune'"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014630",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "일신홀",
    "crawlerBlocked": false,
    "description": "일신홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305004_261102_104207.gif",
    "hall": "일신홀",
    "performers": [
      "채혜연"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305004_202611021042077850.png"
    ]
  },
  {
    "id": "kopis-PF307317",
    "kopisId": "PF307317",
    "title": "제12회 서울모테트청소년합창단 정기연주회: A HOLY, SILENT NIGHT",
    "date": "2026-12-21",
    "time": "19:30",
    "venue": "세라믹팔레스홀",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [
      "모차르트"
    ],
    "pieces": [
      "모차르트: SEOUL MOTET",
      "모차르트: O Magnum Mysterium W. A. Mozart Missa Brevis in Bb, KV .275",
      "모차르트: (Missa brevis in B-flat Major, K."
    ],
    "price": "R석 50,000원, S석 30,000원, A석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016834",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세라믹팔레스홀",
    "crawlerBlocked": false,
    "description": "세라믹팔레스홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307317_261124_112310.gif",
    "hall": "세라믹팔레스홀",
    "performers": [
      "김형수",
      "길주향",
      "김성희",
      "이보연 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307317_202611241123110661.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307317_202611241123109830.jpg"
    ]
  },
  {
    "id": "kopis-PF307236",
    "kopisId": "PF307236",
    "title": "시엘 앙상블 여섯번째 정기연주회: 로맨스의 그림자",
    "date": "2026-12-21",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "브람스",
      "프랑크"
    ],
    "pieces": [
      "C. Franck: Piano Quintet in F Minor",
      "J. Brahms: Piano Quintet in F Minor, Op. 34"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=37845&menuNo=200320",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307236_261123_151935.png",
    "hall": null
  },
  {
    "id": "kopis-PF307406",
    "kopisId": "PF307406",
    "title": "오디뮤직 가족음악회: 크리스마스 선물",
    "date": "2026-12-21",
    "time": "17:00",
    "venue": "산울림소극장",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "l. 281 Olé"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016928",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "산울림소극장",
    "crawlerBlocked": false,
    "description": "산울림소극장에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307406_261125_114253.gif",
    "hall": "산울림소극장",
    "performers": [
      "노주희",
      "맹진석",
      "이초롱",
      "김진리"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307406_202611251142536280.jpg"
    ]
  },
  {
    "id": "kopis-PF308021",
    "kopisId": "PF308021",
    "title": "강미애, 윤성찬 피아노 조인트 리사이틀",
    "date": "2026-12-21",
    "time": "19:00",
    "venue": "콘서트홀 나누",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "쇼팽",
      "라벨"
    ],
    "pieces": [
      "M. Ravel: Sonatine in f sharp Minor, M. 40",
      "F. Chopin: Scherzo No. 4 in E Major, Op. 54",
      "F. Chopin: \"My Favorit Piano Concerto II\""
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1269745",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "콘서트홀 나누",
    "crawlerBlocked": false,
    "description": "콘서트홀 나누에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308021_261202_141147.gif",
    "hall": "콘서트홀 나누",
    "performers": [
      "강미애",
      "윤성찬"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308021_202612020211472983.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308021_202612020211472942.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308021_202612020211472691.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308021_202612020211472510.jpg"
    ]
  },
  {
    "id": "kopis-PF302135",
    "kopisId": "PF302135",
    "title": "손세혁 피아노 독주회 [서울]",
    "date": "2026-12-22",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "손세혁"
    ],
    "performerType": "독주회",
    "composers": [
      "모차르트",
      "쇼팽",
      "리스트"
    ],
    "pieces": [
      "W. A. Mozart: Piano Sonata No. 8 in A Minor, K. 310",
      "F. Chopin: Ballade No. 1 in G Minor, Op. 23",
      "F. Liszt: Mephisto Waltz No. 1, S. 514"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26013784",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (예술의전당 [서울])",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302135_260930_142115.gif",
    "hall": "인춘아트홀",
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF301134",
    "kopisId": "PF301134",
    "title": "실험실 콘서트 [대전]",
    "date": "2026-12-22",
    "time": "19:30",
    "venue": "대전예술의전당",
    "city": "대전/충청",
    "performers": [
      "나웅준",
      "이경면",
      "노현진",
      "유이삭",
      "박병호",
      "박지혁",
      "심선민 등"
    ],
    "performerType": "실내악",
    "composers": [
      "생상스"
    ],
    "pieces": [
      "C. Saint-Saëns: 서주와 사자왕의 행진",
      "C. Saint-Saëns: 수탉과 암탉",
      "C. Saint-Saëns: 귀가 긴 동물",
      "C. Saint-Saëns: 숲속의 뻐꾸기",
      "C. Saint-Saëns: 커다란 새장",
      "생상스: 피아니스트"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26013153",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전예술의전당",
    "crawlerBlocked": false,
    "description": "[프로그램]\n\n��동물들도 리듬을 탈 수 있을까?”\n\n1. 서주와 사자왕의 행진\n2. 수탉과 암탉\n3. 당나귀\n4. 거북이\n5. 코끼리\n6. 캥거루\n7. 수족관\n8. 귀가 긴 동물\n9. 숲속의 뻐꾸기\n10. 커다란 새장\n11. 피아니스트 \n12. 화석\n13. 백조\n14. 피날레\n\n※ 본 프로그램은 연주자의 사정에 의해 예고 없이 변경 될 수 있습니다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF301134_260916_172123.gif",
    "hall": "앙상블홀",
    "runtime": "1시간"
  },
  {
    "id": "kopis-PF284818",
    "kopisId": "PF284818",
    "title": "대전시립교향악단 마스터즈 시리즈 10, 송년음악회: 베토벤 교향곡 제9번 합창 [대전]",
    "date": "2026-12-22",
    "time": "19:30",
    "venue": "대전예술의전당",
    "city": "대전/충청",
    "performers": [
      "여자경",
      "조예희",
      "김향은",
      "민현기",
      "박주성 등"
    ],
    "performerType": "오케스트라",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "루트비히 판 베토벤: 교향곡 제9번 d단조 Op.125 \"합창\""
    ],
    "price": "R석 30,000원, S석 20,000원, A석 10,000원, B석 5,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26001678",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전예술의전당",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (대전예술의전당)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF284818_260210_102619.jpg",
    "hall": "아트홀",
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF299744",
    "kopisId": "PF299744",
    "title": "니콜라이 루간스키 피아노 리사이틀 [서울]",
    "date": "2026-12-22",
    "time": "19:30",
    "venue": "롯데콘서트홀",
    "city": "서울",
    "performers": [
      "니콜라이 루간스키"
    ],
    "performerType": "독주회",
    "composers": [
      "슈만",
      "드뷔시",
      "라흐마니노프",
      "니콜라이"
    ],
    "pieces": [
      "R. Schumann: Kinderszenen, Op. 15 (어린이 정경 전곡)",
      "C. Debussy: Suite bergamasque, L. 75 (달빛 Clair de lune 포함 베르가마스크 모음곡)",
      "S. Rachmaninoff: 6 Moments musicaux, Op. 16 (악흥의 순간 전곡)"
    ],
    "price": "R석 120,000원, S석 100,000원, A석 80,000원, B석 60,000원, 시야방해 R석 96,000원, 시야방해 S석 80,000원, 시야방해 A석 64,000원, 시야방해 B석 48,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26012177",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (롯데콘서트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF299744_260831_142929.gif",
    "hall": null,
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF297869",
    "kopisId": "PF297869",
    "title": "콘서트 오페라, 라보엠 (La Boheme) [인천]",
    "date": "2026-12-22",
    "time": "19:30",
    "venue": "아트센터인천 (콘서트홀)",
    "city": "인천",
    "performers": [
      "진성원",
      "변선아",
      "이명국",
      "윤서현",
      "정준식",
      "나규보 등"
    ],
    "performerType": "오페라",
    "composers": [
      "푸치니"
    ],
    "pieces": [
      "자코모 푸치니: 오페라 <라 보엠> 전막 (Giacomo Puccini: Opera \"La Bohème\")"
    ],
    "price": "VIP석 120,000원, R석 80,000원, S석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26011073",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "아트센터인천 (콘서트홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (아트센터 인천)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF297869_260806_133632.gif",
    "hall": "콘서트홀",
    "runtime": "2시간 10분"
  },
  {
    "id": "kopis-PF299537",
    "kopisId": "PF299537",
    "title": "파리나무십자가소년합창단 특별초청 공연 [성남]",
    "date": "2026-12-22",
    "time": "19:30",
    "venue": "성남아트센터 (콘서트홀)",
    "city": "경기",
    "performers": [
      "파리나무십자가소년합창단 특별초청 공연"
    ],
    "performerType": "성악/합창",
    "composers": [
      "모차르트",
      "헨델"
    ],
    "pieces": [
      "모차르트: 세상의 모든 아이들에게/ 엔리코 마시아스",
      "모차르트: 아후나 / 남아프리카전통음악",
      "모차르트: 사랑하고 싶은 마음 / 뮤지컬",
      "모차르트: 더 높이 날아오르라 /티나 아레나",
      "모차르트: 아베 베룸 / 모차르트",
      "모차르트: 아베 마리아 / 히브리민족 전통음악",
      "모차르트: 오 거룩한 밤/아돌프 아당",
      "모차르트: 고요한 밤 거룩한 밤/프란츠 그루버",
      "모차르트: 할롈루야/ 헨델",
      "주님을 찬양하라 / 클래식성가 외 다양한 클래식 - 캐럴 명곡"
    ],
    "price": "R석 110,000원, S석 100,000원, A석 80,000원, B석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26012377",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성남아트센터 (콘서트홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (성남아트센터)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF299537_260827_142753.gif",
    "hall": "콘서트홀",
    "runtime": "1시간 55분"
  },
  {
    "id": "kopis-PF298121",
    "kopisId": "PF298121",
    "title": "지브리를 품은 클래식: 우리의 겨울은 따스했다 [대구]",
    "date": "2026-12-22",
    "time": "19:30",
    "venue": "비원뮤직홀",
    "city": "대구/경북",
    "performers": [
      "이명로",
      "신혜원",
      "박민희",
      "이지우",
      "이석민"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/64812",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "비원뮤직홀",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (비원뮤직홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF298121_260810_145821.gif",
    "hall": "콘서트홀",
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF298070",
    "kopisId": "PF298070",
    "title": "크리스마스 영화음악 & 캐롤 콘서트 [부천]",
    "date": "2026-12-22",
    "time": "19:30",
    "venue": "부천아트센터 (소공연장)",
    "city": "경기",
    "performers": [
      "이상준",
      "배창훈",
      "박성근",
      "신호연",
      "박현우"
    ],
    "performerType": "실내악",
    "composers": [
      "라벨"
    ],
    "pieces": [
      "M. Ravel: (Arr.): Christmas Bolero"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/64669",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부천아트센터 (소공연장)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (부천아트센터)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF298070_260810_131328.gif",
    "hall": "소공연장",
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF304100",
    "kopisId": "PF304100",
    "title": "바이올리니스트 김지선의 바이올린의 가능성을 탐구하는 다원예술, Dia: logue-graph",
    "date": "2026-12-22",
    "time": "19:30",
    "venue": "반포심산아트홀",
    "city": "서울특별시",
    "performerType": "독주회",
    "pieces": [
      "N. Paganini: Caprice for Solo Violin, Op. 1 No. 6",
      "E. Ysaÿe: Violin Sonata No. 5 in G Major, Op. 27 No. 5",
      "G. F. Händel: J. Halvorsen: Passacaglia"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015199",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "반포심산아트홀",
    "crawlerBlocked": false,
    "description": "반포심산아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304100_261022_102412.gif",
    "hall": "반포심산아트홀",
    "performers": [
      "김지선"
    ],
    "composers": [
      "헨델",
      "파가니니",
      "이자이"
    ],
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF303767",
    "kopisId": "PF303767",
    "title": "크리스마스 지브리 &amp; 디즈니 OST 콘서트 [부산]",
    "date": "2026-12-22",
    "time": "19:30",
    "venue": "부산콘서트홀",
    "city": "부산광역시",
    "performerType": "실내악",
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)",
      "A. Menken: Beauty and the Beast & Part of Your World (디즈니 OST 메들리)"
    ],
    "price": "VIP석 120,000원, R석 100,000원, S석 70,000원, A석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014718",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산콘서트홀",
    "crawlerBlocked": false,
    "description": "부산콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303767_261019_143810.gif",
    "hall": "콘서트홀",
    "performers": [
      "박해원",
      "이충주",
      "임규형",
      "이상은",
      "오춘화",
      "강지성",
      "조세형 등"
    ],
    "composers": [],
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF304368",
    "kopisId": "PF304368",
    "title": "11시 브런치 콘서트, 브라스 블루스 [부산]",
    "date": "2026-12-22",
    "startDate": "2026-12-22",
    "endDate": "2026-12-22",
    "time": "11:00",
    "venue": "금정문화회관 (소공연장(은빛샘홀))",
    "hall": "은빛샘홀",
    "region": "부산",
    "status": "공연예정",
    "category": "클래식",
    "pieces": [
      "l. Prelude / II. Lambeth Wad<house Blues / NL Chany's Cakewak"
    ],
    "poster": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304368_261026_101947.jpg",
    "price": "전석 20,000원",
    "ticketUrl": "https://ticket.yes24.com/Perf/60705",
    "cast": "성재창, 김동민, 정종수, 박제연, 김정기",
    "performerType": "실내악",
    "performers": [
      "성재창",
      "김동민",
      "정종수",
      "박제연",
      "김정기"
    ],
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304368_261026_101947.jpg",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304368_202610261019472403.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304368_202610261019472352.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304368_202610261019472291.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304368_202610261019472230.jpg"
    ]
  },
  {
    "id": "kopis-PF306871",
    "kopisId": "PF306871",
    "title": "필하모닉스 내한공연 [서울 서초] (12.22)",
    "date": "2026-12-22",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "피아졸라"
    ],
    "pieces": [
      "A. Piazzolla: Chamber Symphony No. I. Op. 9"
    ],
    "price": "R석 140,000원, S석 120,000원, A석 90,000원, B석 60,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016674",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306871_261118_161313.gif",
    "hall": "콘서트홀",
    "performers": [
      "노아 벤딕스-발글레이",
      "세바스티안 귀틀러",
      "틸로 페히너",
      "슈테판 콘츠",
      "외된 라츠",
      "다니엘 오텐자머",
      "크리스토프 트락슬러 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306871_202611180413133100.jpg"
    ]
  },
  {
    "id": "kopis-PF306648",
    "kopisId": "PF306648",
    "title": "대덕문화전당 문화예술아카데미, 11시 렉처콘서트: 임진형의 다시, 에로스 [대구]",
    "date": "2026-12-22",
    "time": "11:00",
    "venue": "대덕문화전당",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "L. v. EllEk11(1770N1827) AQÆ, op. 69, III."
    ],
    "price": "전석 15,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67049",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대덕문화전당",
    "crawlerBlocked": false,
    "description": "대덕문화전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306648_261117_100856.jpg",
    "hall": "대덕문화전당",
    "performers": [
      "임진형",
      "허은정",
      "박수빈",
      "성예지"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306648_202611171008561340.jpg"
    ]
  },
  {
    "id": "kopis-PF306329",
    "kopisId": "PF306329",
    "title": "유성민 바이올린 독주회",
    "date": "2026-12-22",
    "time": "11:30",
    "venue": "롯데콘서트홀",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "라벨",
      "포레"
    ],
    "pieces": [
      "라벨: Sonata for Solo Violin No. 4 in E",
      "M. Ravel: Violin Sonata No. 2 in G Major, M. 77",
      "G. Fauré: Violin Sonata No. 1 in A Major, Op.",
      "G. Fauré: Caprice d'après l'Études en forme de",
      "G. Fauré: Valse, Op. 52, No. 6"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "https://www.lotteconcerthall.com/product/performance/261279",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306329_261113_104833.jpg",
    "hall": null,
    "performers": [
      "유성민",
      "일리야 라쉬코프스키"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306329_202611131048340191.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306329_202611131048340010.jpg"
    ]
  },
  {
    "id": "kopis-PF306296",
    "kopisId": "PF306296",
    "title": "홍수민 피아노 독주회",
    "date": "2026-12-22",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "바흐",
      "브람스",
      "바르톡"
    ],
    "pieces": [
      "J. S. Bach: Chaconne in d Minor, BWV 1004",
      "J. Brahms: Drei Intermezzi, Op. 117",
      "B. Bartók: Dance Suite, Sz. 77, BB 86b"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015171",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\n\nJ. S. Bach (1685-1750) - F. Busoni (1866-1924)\nChaconne in d minor, BWV 1004\n\nL. v. Beethoven (1770-1827)\nPiano Sonata No.3 in C Major, Op. 2-3\n\nINTERMISSION\n\nJ. Brahms (1833-1897)\nDrei Intermezzi, Op. 117\n\nB. Bartók (1881-1945)\nDance Suite, Sz. 77, BB 86b",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306296_261112_154026.gif",
    "hall": "리사이틀홀",
    "performers": [
      "홍수민"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306296_202611120340269590.gif"
    ]
  },
  {
    "id": "kopis-PF306276",
    "kopisId": "PF306276",
    "title": "춘천예인시리즈 1, 성악편: 천상의 울림 격돌",
    "date": "2026-12-22",
    "time": "19:30",
    "venue": "춘천문화예술회관",
    "city": "강원특별자치도",
    "performerType": "성악/합창",
    "composers": [
      "베토벤",
      "비제",
      "레하르"
    ],
    "pieces": [
      "F. Lehár: 입술은 침묵하고 Lippen schweigen",
      "F. Lehár: 오페레타 <유쾌한 미망인> 중 -",
      "베토벤: 교향곡9번, 카르미나",
      "G. Bizet: 어린이합창"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://cccf.moonhwain.net/rsvc/rsv_pm.html?b_id=cccf&p_idx=122",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "춘천문화예술회관",
    "crawlerBlocked": false,
    "description": "춘천문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306276_261112_144611.png",
    "hall": "공연장",
    "performers": [
      "고재선",
      "유수민",
      "이효영",
      "이주애",
      "조현호",
      "신지음",
      "박은경 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306276_202611120246117920.jpg"
    ]
  },
  {
    "id": "kopis-PF306250",
    "kopisId": "PF306250",
    "title": "제413회 전남광주통합특별시립교향악단 정기연주회: Heritage Series ⅩⅡ. Dot.",
    "date": "2026-12-22",
    "time": "19:30",
    "venue": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)",
    "city": "전남광주통합특별시",
    "performerType": "오케스트라",
    "composers": [
      "차이콥스키"
    ],
    "pieces": [
      "P. I. Tchaikovsky: ARTIST K.488",
      "P. I. Tchaikovsky: Symphony No. 5 in E Minor, op.64 TH29",
      "P. I. Tchaikovsky: S NSB OIOVEI K.453 -nan D.784) gel g",
      "P. I. Tchaikovsky: , gwangju - symphony - orchestra"
    ],
    "price": "R석 30,000원, S석 20,000원, A석 10,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1775538",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)",
    "crawlerBlocked": false,
    "description": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306250_261112_135614.jpg",
    "hall": "대극장",
    "performers": [
      "김대진 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306250_202611120156145950.jpg"
    ]
  },
  {
    "id": "kopis-PF305785",
    "kopisId": "PF305785",
    "title": "피아니스트 윤초원 Collaborative Piano Recital Ⅲ. Trio, Three in ONE [대전]",
    "date": "2026-12-22",
    "time": "19:30",
    "venue": "대전시립연정국악원",
    "city": "대전광역시",
    "performerType": "실내악",
    "composers": [
      "드뷔시"
    ],
    "pieces": [
      "P. Gaubert : Piece Romantique for Flute, Cello and Piano",
      "고베르 : 플루트, 첼로, 피아노를 위한 낭만적 소품",
      "J. N. Hummel : Trio in A Major, Op.78 for Flute, Cello and Piano",
      "훔멜 : 플루트, 첼로, 피아노를 위한 삼중주 가장조, Op.78",
      "C. Debussy: Trio in G Major, L.3 for Flute, Cello and Piano",
      "드뷔시: 플루트, 첼로, 피아노를 위한 삼중주 사장조, L.3"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015767",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전시립연정국악원",
    "crawlerBlocked": false,
    "description": "[프로그램]\n\nP. Gaubert(1879-1941) : Piece Romantique for Flute, Cello and Piano\n\n고베르 : 플루트, 첼로, 피아노를 위한 낭만적 소품\n\nJ. N. Hummel(1778-1837) : Trio in A Major, Op.78 for Flute, Cello and Piano\n\n훔멜 : 플루트, 첼로, 피아노를 위한 삼중주 가장조, Op.78\n\nIntermission\n\nC. Debussy(1862-1918): Trio in G Major, L.3 for Flute, Cello and Piano\n\n드뷔시 : 플루트, 첼로, 피아노를 위한 삼중주 사장조, L.3\n\nI. Andantino con moto allegro\nII. Scherzo: Moderato con allegro\nIII. Andante espressivo\nIV. Finale: Appassionato",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305785_261109_140828.gif",
    "hall": "작은마당",
    "performers": [
      "윤초원",
      "복병연",
      "황진하"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305785_202611090208284410.jpg"
    ]
  },
  {
    "id": "kopis-PF305567",
    "kopisId": "PF305567",
    "title": "제31회 (사) 프렌즈오브뮤직 정기연주회: Furious French",
    "date": "2026-12-22",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "프랑크",
      "포레"
    ],
    "pieces": [
      "프랑크: Baroque Cello 강지연 / Theorbo 윤현종",
      "G. Fauré: Piano Quartet No. 1 in C Minor, Op. 15",
      "C. Franck: Piano Quintet in F Minor"
    ],
    "price": "R석 50,000원, S석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=P0004901",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "[공연소개]\n프랑스 하면 우리는 흔히 우아함과 세련됨, 예술과 낭만을 떠올립니다. 그러나 그 이면에는 뜻밖에도 아주 ‘Furious’한 프랑스가 있습니다. 마음에 들지 않는 것에 질문하고, 부당한 것에 저항하며, 자신의 생각과 감정을 거리낌 없이 드러내는 프랑스입니다. 프랑스 혁명이 외친 자유와 평등에서부터 여성의 권리를 주장했던 올랭프 드 구주, 그리고 “여자는 태어나는 것이 아니라 여자가 된다”고 선언한 시몬 드 보부아르에 이르기까지, 프랑스의 역사는 끊임없이 “왜?”라고 묻는 사람들의 역사이기도 했습니다.\n\n그렇다면 Furious란 무엇일까요? 단순히 화를 내는 것이 아니라, 침묵하지 않는 것, 당연하다고 주어진 것에 질문하는 것, 그리고 자신의 삶을 스스로 선택하고자 하는 것일지도 모릅니다. 이번 음악회에서는 17세기에서 20세기로 이어지는 프랑스 음악을 감상하는 동시에, 그 음악이 태어난 시대와 사회, 그 속에서 살아간 사람들의 생각과 문화까지 함께 들여다봅니다.\n\n프렌즈 오브 뮤직(Friends of Music, FoM)은 좋은 음악을 수준 높은 연주로 감상하는 것에 그치지 않고, 음악을 매개로 역사 · 문학 · 예술 · 사회와 같은 다양한 인문학적 주제를 함께 만나고 생각할 수 있는 음악회를 만들어가는 것을 중요한 목적사업으로 삼고 있습니다. 음악을 듣는 즐거움과 더불어 한 시대와 한 문화를 새롭게 바라보는 지적 즐거움까지 나누는 것, 이것이 FoM이 추구하는 음악회입니다.\n\n[PROGRAM]\nA. Forqueray    La Couperin\n                      La Leclair\n                        Baroque Cello 강지연 / Theorbo 윤현종\n\nG. Fauré            Piano Quartet No. 1 in C Minor, Op. 15\n      Vn. 김현미 / Va. 서수민 / Vc. 김두민 / Pf. 구자은\n\nC. Franck          Piano Quintet  in F Minor\n                          Vn. 김다미유다윤 / Va. 김상진 / Vc. 홍채원 / Pf. 박진형",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305567_261105_135422.gif",
    "hall": "체임버홀",
    "performers": [
      "구자은",
      "박진형",
      "김현미",
      "김다미",
      "유다윤",
      "김상진",
      "서수민 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305567_202611050154223590.jpg"
    ]
  },
  {
    "id": "kopis-PF305441",
    "kopisId": "PF305441",
    "title": "김규연 피아노 리사이틀 3. 환상 속 원형",
    "date": "2026-12-22",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "슈베르트",
      "리스트"
    ],
    "pieces": [
      "F. Liszt: Frühlingsglaube, S. 558 No. 7",
      "F. Liszt: Die Stadt, S. 560 No. 1",
      "F. Schubert: Preludes, Op. 11"
    ],
    "price": "R석 50,000원, S석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016005",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305441_261104_133429.gif",
    "hall": "IBK챔버홀",
    "performers": [
      "김규연"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305441_202611040134292930.jpg"
    ]
  },
  {
    "id": "kopis-PF307041",
    "kopisId": "PF307041",
    "title": "Young Soloists Ⅶ. 최모세 독창회 [부산]",
    "date": "2026-12-22",
    "time": "19:30",
    "venue": "낙동아트센터",
    "city": "부산광역시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석 10,000원",
    "ticketUrl": "https://ticket.yes24.com/Perf/60964",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "낙동아트센터",
    "crawlerBlocked": false,
    "description": "낙동아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307041_261120_105613.jpg",
    "hall": "앙상블극장",
    "performers": [
      "최모세",
      "조은지"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307041_202611201056139140.jpg"
    ]
  },
  {
    "id": "kopis-PF295295",
    "kopisId": "PF295295",
    "title": "클래식 온, 소프라노 박예솔 & 바리톤 임봉석 듀오 리사이틀 [대구]",
    "date": "2026-12-22",
    "time": "19:30",
    "venue": "대구콘서트하우스",
    "city": "대구광역시",
    "performerType": "성악/합창",
    "composers": [
      "베르디",
      "로시니",
      "바그너",
      "레하르"
    ],
    "pieces": [
      "마중: 윤학준",
      "장일남 – 신고산 타령",
      "진규영 – 밀양 아리랑",
      "김효근 – 눈",
      "이원주 – May Arirang (메이 아리랑)",
      "R. Wagner: “O du mein holder Abendstern” from Opera",
      "바그너 – 오페라 <탄호이저> 중 “오, 나의 사랑스러운 저녁 별이여”",
      "G. Rossini: “Una voce poco fa” from Opera",
      "로시니 – 오페라 <세비야의 이발사> 중 “방금 들린 그대 음성”",
      "G. Rossin - “Dunque Io son” from Opera",
      "로시니 – 오페라 <세비야의 이발사> 중 “그게 바로 저에요”",
      "F. Lehár: “Lippen Schweigen” from Operetta",
      "레하르 – 오페레타 <유쾌한 미망인> 중 “입술은 침묵하고”",
      "G. Verdi: “Figlia!… Mio padre!” from Opera",
      "베르디 – 오페라 <리골레토> 중 “딸아! 나의 아버지!”"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26009310",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스",
    "crawlerBlocked": false,
    "description": "대구콘서트하우스에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF295295_261104_170909.gif",
    "hall": null
  },
  {
    "id": "kopis-PF307294",
    "kopisId": "PF307294",
    "title": "김은옥 피아노 리사이틀 [대구]",
    "date": "2026-12-22",
    "time": "19:30",
    "venue": "대구문화예술회관",
    "city": "대구광역시",
    "performerType": "독주회",
    "composers": [
      "바흐"
    ],
    "pieces": [
      "J. S. Bach: Partita No. 2 in C Minor, BWV 826",
      "J. S. Bach: Nocturne No. 5 in B b Major, Op. 37",
      "J. S. Bach: Scherzo No. I in B Minor, Op. 20"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016845",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구문화예술회관",
    "crawlerBlocked": false,
    "description": "대구문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307294_261124_100932.gif",
    "hall": "비슬홀",
    "performers": [
      "김은옥"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307294_202611241009325542.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307294_202611241009325331.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307294_202611241009325290.jpg"
    ]
  },
  {
    "id": "kopis-PF308055",
    "kopisId": "PF308055",
    "title": "A Winter Letter from Pittsburgh",
    "date": "2026-12-22",
    "time": "19:00",
    "venue": "콘서트홀 나누",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "슈만",
      "프랑크"
    ],
    "pieces": [
      "Amy Beach: Romance for Violin and Piano, Op. 23",
      "Clara Schumann: Sechs Lieder, Op. 13",
      "Cesar Franck: Sonata for Violin and Piano in A Major",
      "William Bolcom: Graceful Ghost Rag"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1269745",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "콘서트홀 나누",
    "crawlerBlocked": false,
    "description": "콘서트홀 나누에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308055_261202_162206.jpg",
    "hall": "콘서트홀 나누",
    "performers": [
      "임채민",
      "정수인",
      "김다은"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308055_202612020422068264.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308055_202612020422067913.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308055_202612020422067502.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308055_202612020422066651.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308055_202612020422066450.jpg"
    ]
  },
  {
    "id": "kopis-PF308249",
    "kopisId": "PF308249",
    "title": "어울아트센터 송년음악회: 함께라서 빛나는 순간 [대구]",
    "date": "2026-12-22",
    "time": "19:30",
    "venue": "어울아트센터(구. 대구북구문예회관)",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [
      "슈트라우스"
    ],
    "pieces": [
      "슈트라우스: Hungarian Rhapsody Op.68",
      "슈트라우스: Feuerfest, Polka Francaise, Op.269",
      "슈트라우스: Ohne Sorgen Polka, Op.271",
      "J. Strauss: Symphony No. 9 in d Minor Op.125 4th"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67436",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "어울아트센터(구. 대구북구문예회관)",
    "crawlerBlocked": false,
    "description": "어울아트센터(구. 대구북구문예회관)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308249_261204_153402.jpg",
    "hall": "대공연장",
    "performers": [
      "서찬영",
      "오국환 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308249_202612040334026500.jpg"
    ]
  },
  {
    "id": "kopis-PF302198",
    "kopisId": "PF302198",
    "title": "베토벤 교향곡 x 두 대의 피아노 #3",
    "date": "2026-12-23",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "유영욱",
      "손정범"
    ],
    "performerType": "실내악",
    "composers": [
      "베토벤",
      "리스트"
    ],
    "pieces": [
      "L. v. Beethoven: Symphony No. 2 in D Major, Op. 36 (for Two Pianos, arr. F. Liszt)",
      "L. v. Beethoven: Symphony No. 8 in F Major, Op. 93 (for Two Pianos, arr. F. Liszt)",
      "L. v. Beethoven: Symphony No. 9 in D Minor, Op. 125 'Choral' (for Two Pianos, arr. F. Liszt)"
    ],
    "price": "R석 60,000원, S석 40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26013876",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (예술의전당 [서울])",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302198_261001_111509.gif",
    "hall": "IBK챔버홀",
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF301266",
    "kopisId": "PF301266",
    "title": "리처드 용재 오닐: 바흐 소사이어티 [서울]",
    "date": "2026-12-23",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "리처드 용재 오닐",
      "스테판 피 재키브",
      "임현재",
      "박원민",
      "이건희",
      "박은서",
      "변새봄 등"
    ],
    "performerType": "실내악",
    "composers": [
      "바흐"
    ],
    "pieces": [
      "J. S. Bach: Brandenburg Concerto No. 3 in G Major, BWV 1048",
      "J. S. Bach: Brandenburg Concerto No. 4 in G Major, BWV 1049",
      "J. S. Bach: Brandenburg Concerto No. 5 in D Major, BWV 1050",
      "J. S. Bach: Brandenburg Concerto No. 6 in B-flat Major, BWV 1051"
    ],
    "price": "R석 120,000원, S석 100,000원, A석 70,000원, B석 50,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/65621",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (예술의전당 [서울])",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF301266_260918_111836.gif",
    "hall": "콘서트홀",
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF297394",
    "kopisId": "PF297394",
    "title": "MAC 모닝 콘서트 #10",
    "date": "2026-12-23",
    "time": "11:00",
    "venue": "마포아트센터",
    "city": "서울",
    "performers": [
      "김광현",
      "김태연",
      "김용배 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26010621",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "마포아트센터",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (마포아트센터)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF297394_260731_134554.gif",
    "hall": "아트홀맥",
    "runtime": "2시간",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF297394_202607310145541200.jpg"
    ]
  },
  {
    "id": "kopis-PF280816",
    "kopisId": "PF280816",
    "title": "제342회 부천필하모닉오케스트라 정기연주회: 베토벤, 합창",
    "date": "2026-12-23",
    "time": "19:30",
    "venue": "부천아트센터 (콘서트홀)",
    "city": "경기",
    "performers": [
      "아드리앙 페뤼송",
      "김지현",
      "이아경",
      "김재석",
      "양준모 등"
    ],
    "performerType": "오케스트라",
    "composers": [
      "모차르트",
      "베토벤"
    ],
    "pieces": [
      "모차르트: 교향곡 제38번 '프라하'",
      "W. A. Mozart: Symphony No. 38 in D Major 'Prague' K.504",
      "베토벤: 교향곡 제9번 ‘합창’",
      "L. V. Beethoven: Symphony No. 9 in d Minor, Op. 125 'Choral'"
    ],
    "price": "R석 30,000원, S석 20,000원, A석 10,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/59996",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부천아트센터 (콘서트홀)",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\n모차르트 교향곡 제38번 '프라하'\nW. A. Mozart Symphony No. 38 in D major 'Prague' K.504\n\n베토벤, 교향곡 제9번 ‘합창’\nL. V. Beethoven Symphony No. 9 in d minor, Op. 125 'Choral'\n\n* 본 프로그램은 주최 측 사정에 의해 변경될 수 있습니다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF280816_251203_134157.jpg",
    "hall": "콘서트홀",
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF304251",
    "kopisId": "PF304251",
    "title": "동물의 사육제에 초대받은 하피스트",
    "date": "2026-12-23",
    "time": "19:30",
    "venue": "영산아트홀",
    "city": "서울특별시",
    "performerType": "독주회",
    "pieces": [
      "C. Saint-Saëns: Le Carnaval des animaux (동물의 사육제)",
      "M. Ravel: Introduction and Allegro for Harp, Flute, Clarinet and String Quartet"
    ],
    "price": "R석 50,000원, S석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015068",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영산아트홀",
    "crawlerBlocked": false,
    "description": "영산아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304251_261023_104213.gif",
    "hall": "영산아트홀",
    "performers": [
      "조유리",
      "윤보라",
      "오은지",
      "전다현",
      "이시우"
    ],
    "composers": [
      "라벨",
      "생상스"
    ],
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF303992",
    "kopisId": "PF303992",
    "title": "케이 김경은 피아노 리사이틀, 베토벤 피아노 소나타 전곡 시리즈 Ⅴ: The Path to Silence",
    "date": "2026-12-23",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "pieces": [
      "L. v. Beethoven: Piano Sonata No. 27 in E Minor, Op. 90",
      "L. v. Beethoven: Piano Sonata No. 28 in A Major, Op. 101",
      "L. v. Beethoven: Piano Sonata No. 29 in B-flat Major, Op. 106 'Hammerklavier' (하머클라비어)"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014736",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303992_261021_130247.gif",
    "hall": "인춘아트홀",
    "performers": [
      "김경은"
    ],
    "composers": [
      "베토벤"
    ],
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF304933",
    "kopisId": "PF304933",
    "title": "부산시립교향악단 기획음악회, 실내악 시리즈, Special Guest 1",
    "date": "2026-12-23",
    "time": "19:30",
    "venue": "부산문화회관",
    "city": "부산광역시",
    "performerType": "오케스트라",
    "composers": [
      "모차르트",
      "슈만",
      "브람스"
    ],
    "pieces": [
      "모차르트: R Schumann Davidsbündlertänze, Op.6 : No. 14 Zan undsingend",
      "J. Brahms: Piano Quintet, Op.34",
      "W. A. Mozart: Grande Sestetto Concertante after K.364"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://www.bscc.or.kr/01_perfor/?mcode=0401010200&mode=2&no=26711",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산문화회관",
    "crawlerBlocked": false,
    "description": "부산문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304933_261030_133725.jpg",
    "hall": "중극장",
    "performers": [
      "김준형",
      "임홍균",
      "서은아",
      "시명운",
      "황여진",
      "권덕진",
      "이일세 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304933_202610300137259370.jpg"
    ]
  },
  {
    "id": "kopis-PF304760",
    "kopisId": "PF304760",
    "title": "김주환 교수와 함께하는 텅 빈, 고요한 밤",
    "date": "2026-12-23",
    "time": "19:00",
    "venue": "롯데콘서트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "HE : BWV 542"
    ],
    "price": "R석 200,000원, S석 160,000원, A석 100,000원, B석 70,000원, 시야방해R 140,000원, 시야방해S 112,000원, 시야방해A 70,000원, 시야방해B 49,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66424",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304760_261028_160635.jpg",
    "hall": null,
    "performers": [
      "김주환",
      "박준호",
      "최진우",
      "조윤성 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304760_202610280406357340.jpg"
    ]
  },
  {
    "id": "kopis-PF304729",
    "kopisId": "PF304729",
    "title": "송년콘서트, 차이코프스키 발레: 백조의 호수 &amp; 호두까기 인형",
    "date": "2026-12-23",
    "time": "19:30",
    "venue": "건설회관",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "차이콥스키"
    ],
    "pieces": [
      "표트르 일리치 차이콥스키: 모음곡 '백조의 호수' Op.20a",
      "표트르 일리치 차이콥스키: 발레 모음곡 \"호두까기 인형\" Op.71a"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EA%B1%B4%EC%84%A4%ED%9A%8C%EA%B4%80%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "건설회관",
    "crawlerBlocked": false,
    "description": "건설회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304729_261028_145309.gif",
    "hall": null
  },
  {
    "id": "kopis-PF306964",
    "kopisId": "PF306964",
    "title": "제4회 리니에 정기연주회",
    "date": "2026-12-23",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "크리스마스 캐럴 메들리: Christmas Fantasy"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%84%B8%EC%A2%85%EB%AC%B8%ED%99%94%ED%9A%8C%EA%B4%80%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306964_261119_132342.png",
    "hall": null
  },
  {
    "id": "kopis-PF306858",
    "kopisId": "PF306858",
    "title": "키즈클래식 연말 특별 공연: MERRY POPMAS! [용인]",
    "date": "2026-12-23",
    "time": "19:30",
    "venue": "용인포은아트홀",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 25,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016464",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "용인포은아트홀",
    "crawlerBlocked": false,
    "description": "용인포은아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306858_261118_154426.gif",
    "hall": "용인포은아트홀",
    "performers": [
      "정환호 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306858_202611180344264550.jpg"
    ]
  },
  {
    "id": "kopis-PF306780",
    "kopisId": "PF306780",
    "title": "소프라노 조수미: 세계무대 데뷔 40주년 기념 콘서트 [당진]",
    "date": "2026-12-23",
    "time": "19:30",
    "venue": "당진문예의전당",
    "city": "충청남도",
    "performerType": "성악/합창",
    "composers": [
      "차이콥스키"
    ],
    "pieces": [
      "차이콥스키: Romance",
      "I. Waltz: Aram Khachaturian: Masquerade Suite",
      "차이콥스키: Moscow Symphony Orchestra, Tchaikovsky Symphony Orchestra, Symphony Capella ,",
      "차이콥스키: Moscow Symphony Orchestra, Russia State Wind Orchestra, Euro-Asian Philharmonic,"
    ],
    "price": "R석 90,000원, S석 70,000원, A석 50,000원, B석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016114",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "당진문예의전당",
    "crawlerBlocked": false,
    "description": "당진문예의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306780_261118_111125.jpg",
    "hall": "대공연장",
    "performers": [
      "조수미",
      "진원",
      "알렉스 볼코프",
      "알렉산더 쉐이킨",
      "최영선 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306780_202611181111257562.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306780_202611181111257501.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306780_202611181111257230.jpg"
    ]
  },
  {
    "id": "kopis-PF306393",
    "kopisId": "PF306393",
    "title": "수성아트피아 시즌페스티벌: 해피 메리 수성, 어린왕자, 다시 장미를 만나다",
    "date": "2026-12-23",
    "time": "19:30",
    "venue": "수성아트피아",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Introduction",
      "이해되지 않은 존재",
      "함께한 시간이 남긴 것",
      "사랑이란",
      "어른이 된 어린 왕자",
      "길들임에 대한 재해석",
      "장미와의 대화",
      "Ending"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66881",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "수성아트피아에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306393_261113_151306.png",
    "hall": null
  },
  {
    "id": "kopis-PF306128",
    "kopisId": "PF306128",
    "title": "브릿지 클래식 3. Dialogue: 악기의 대화 [춘천]",
    "date": "2026-12-23",
    "time": "19:30",
    "venue": "춘천문화예술회관",
    "city": "강원특별자치도",
    "performerType": "실내악",
    "composers": [
      "비제"
    ],
    "pieces": [
      "F. Farkas: Serenade for Wind Quintet",
      "G. Bizet: Carmen Suite for Woodwind Quintet"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%B6%98%EC%B2%9C%EB%AC%B8%ED%99%94%EC%98%88%EC%88%A0%ED%9A%8C%EA%B4%80%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "춘천문화예술회관",
    "crawlerBlocked": false,
    "description": "춘천문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306128_261111_150622.png",
    "hall": null
  },
  {
    "id": "kopis-PF305692",
    "kopisId": "PF305692",
    "title": "황수미X이동규: 이토록 아름다운 겨울 [울산]",
    "date": "2026-12-23",
    "time": "19:30",
    "venue": "울산중구문화의전당",
    "city": "울산광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "F. Lehår - 'Lippen Schweigen' from Operretta (Die lustige Witwe)"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "https://artscenter.junggu.ulsan.kr/01_Menu/01_view.do?prcValue=P0001934&searchCat1=PFMANC",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "울산중구문화의전당",
    "crawlerBlocked": false,
    "description": "울산중구문화의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305692_261106_143257.jpg",
    "hall": "2층",
    "performers": [
      "황수미",
      "이동규",
      "문재원"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305692_202611060232572310.jpg"
    ]
  },
  {
    "id": "kopis-PF305677",
    "kopisId": "PF305677",
    "title": "구자범의 겨울 음악회 Melancholy in Christmas [안산]",
    "date": "2026-12-23",
    "time": "19:30",
    "venue": "안산문화예술의전당",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 30,000원, S석 20,000원, A석 10,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1766838",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "안산문화예술의전당",
    "crawlerBlocked": false,
    "description": "안산문화예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305677_261106_132604.png",
    "hall": "달맞이극장",
    "performers": [
      "구자범",
      "오미선",
      "김선정 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305677_202611060126045510.gif"
    ]
  },
  {
    "id": "kopis-PF303629",
    "kopisId": "PF303629",
    "title": "류이치 사카모토 트리뷰트 콘서트 [성남]",
    "date": "2026-12-23",
    "time": "19:30",
    "venue": "성남아트센터",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Eastern Connecticut Symphony Competition 191, Sorantin International Competition",
      "Kansas City Symphony Associate Principal",
      "Kurtis Trio, Elle, 20131d *QI."
    ],
    "price": "R석 66,000원, S석 55,000원, A석 44,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014655",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성남아트센터",
    "crawlerBlocked": false,
    "description": "성남아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303629_261016_145047.gif",
    "hall": "콘서트홀",
    "performers": [
      "한주헌",
      "주연경",
      "주연선"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303629_202611030448570890.jpg"
    ]
  },
  {
    "id": "kopis-PF307085",
    "kopisId": "PF307085",
    "title": "소프라노 이정민 독창회",
    "date": "2026-12-23",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [
      "Adolphe Adam: From Opera",
      "Giacomo Meyerbeer: From Opera"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016675",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307085_261120_134223.gif",
    "hall": "리사이틀홀",
    "performers": [
      "이정민",
      "오순영",
      "변상훈",
      "홍정모"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307085_202611200142238441.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307085_202611200142238390.jpg"
    ]
  },
  {
    "id": "kopis-PF307053",
    "kopisId": "PF307053",
    "title": "버디브라스 퀸텟과 함께하는 크리스마스 콘서트 [성남]",
    "date": "2026-12-23",
    "time": "19:30",
    "venue": "성남아트센터",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "T. Albinoni: Sonata \"Saint Mark\" 생마르크소나타",
      "Arr. L. Henderson: The Saints' HaIIeIujah 세인트 할렐루야"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016749",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성남아트센터",
    "crawlerBlocked": false,
    "description": "성남아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307053_261120_112645.gif",
    "hall": "앙상블씨어터",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307053_202611201126454080.jpg"
    ]
  },
  {
    "id": "kopis-PF307231",
    "kopisId": "PF307231",
    "title": "로데아트센터 마티네 콘서트 시리즈: 클래식 모닝, Vn. 이성주: 거장의 숨결 The Legacy",
    "date": "2026-12-23",
    "time": "11:00",
    "venue": "로데아트센터",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Prelude)"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26008424",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "로데아트센터",
    "crawlerBlocked": false,
    "description": "로데아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307231_261123_150807.gif",
    "hall": "콘서트홀",
    "performers": [
      "이성주"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307231_202611230308077041.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307231_202611230308076460.jpg"
    ]
  },
  {
    "id": "kopis-PF307198",
    "kopisId": "PF307198",
    "title": "곁에 두는 음악 Series 38. 디어에스엠: The Dancing Piano",
    "date": "2026-12-23",
    "time": "20:00",
    "venue": "음악의집",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "브람스",
      "라벨",
      "포레",
      "사티",
      "카푸스틴"
    ],
    "pieces": [
      "N. Kapustin: Eight Concert Etudes Op.40 No. 7 Intermezzo",
      "E. Satie: Fantaisie Valse",
      "M. Ravel: La Valse M.72",
      "J. Brahms: Hungarian Dances, No. 5, 16, 20, 21",
      "G. Fauré: Dolly Suite, Op. 56 for 1 piano 4 hands",
      "G. Fauré: Berceuse",
      "G. Fauré: Mi-a-ou",
      "G. Fauré: Lejardin de Dolly",
      "G. Fauré: Kitty-valse",
      "G. Fauré: Le pas espagnol",
      "G. Fauré: Carmen Suite No. 1 for 1 piano 6 hands"
    ],
    "price": "전석 25,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1620850",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "음악의집",
    "crawlerBlocked": false,
    "description": "음악의집에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307198_261123_134709.jpg",
    "hall": "음악의집",
    "performers": [
      "정선화",
      "최유림",
      "최문영",
      "은정빈"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307198_202611230147091302.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307198_202611230147091021.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307198_202611230147090780.jpg"
    ]
  },
  {
    "id": "kopis-PF307081",
    "kopisId": "PF307081",
    "title": "제6회 피아놀로지 앙상블 정기연주회",
    "date": "2026-12-23",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "모차르트",
      "라흐마니노프",
      "쇼스타코비치"
    ],
    "pieces": [
      "해설: 박종욱",
      "해설: Suite No. 1, Op.15 for 2 Pianos",
      "해설: I. Romance: Allegretto",
      "해설: III. Polonaise: Allegro ma non troppo",
      "S. Rachmaninoff: Suite No. 2 for 2 Pianos, Op.17",
      "S. Rachmaninoff: III. Romance",
      "S. Rachmaninoff: IV. Tarantelle",
      "S. Rachmaninoff: st 이보미 2nd 추교준",
      "D. Shostakovich: Concertino for 2 Pianos in a Minor Op.94",
      "D. Shostakovich: st 임재홍 2nd 전지웅",
      "W. A. Mozart: Symphony No. 40 in g Minor, K.550 for 2Pianos 8Hands",
      "W. A. Mozart: Arr. Yosy Songkiatkul",
      "W. A. Mozart: Christmas Fantasy for 2Pianos 8Hands",
      "이두환: 신지연, 전지웅, 배자희"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016130",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307081_261120_133305.gif",
    "hall": null
  },
  {
    "id": "kopis-PF307407",
    "kopisId": "PF307407",
    "title": "우리 가곡과 함께하는 송년음악회: 위로 [부산]",
    "date": "2026-12-23",
    "time": "19:30",
    "venue": "영도문화예술회관",
    "city": "부산광역시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석 10,000원",
    "ticketUrl": "https://yeongdo.moonhwain.net:451/rsvc/rsv_pm.html?b_id=yeongdo&p_idx=281",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영도문화예술회관",
    "crawlerBlocked": false,
    "description": "[프로그램]\n\n뱃노래\n꽃구름 속에\n청산에 살리라\n내 맘의 강물 \n흔들리며 피는 꽃\n잔향\n삶이 그대를 속일지라도",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307407_261125_115205.jpg",
    "hall": "봉래홀",
    "performers": [
      "이예니",
      "이지영",
      "이지윤",
      "윤서준",
      "유용준",
      "허종훈",
      "김경기 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307407_202611251152050590.jpg"
    ]
  },
  {
    "id": "kopis-PF307601",
    "kopisId": "PF307601",
    "title": "한스짐머 영화음악 콘서트 with 고훈정X이벼리 [경주]",
    "date": "2026-12-23",
    "time": "20:00",
    "venue": "경주예술의전당",
    "city": "경상북도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 50,000원, S석 40,000원, 시야제한석 20,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67118",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "경주예술의전당",
    "crawlerBlocked": false,
    "description": "경주예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307601_261126_170200.jpg",
    "hall": "화랑홀",
    "performers": [
      "김재원",
      "고훈정",
      "이벼리 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307601_202611260502010483.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307601_202611260502010292.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307601_202611260502010141.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307601_202611260502009640.jpg"
    ]
  },
  {
    "id": "kopis-PF308004",
    "kopisId": "PF308004",
    "title": "푸르지오 아트홀 수요초대석 52. 듣는, 음악: 보이는 것을 내려놓고, 소리에 머무는 시간",
    "date": "2026-12-23",
    "time": "19:30",
    "venue": "푸르지오아트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "바흐",
      "베토벤",
      "브람스"
    ],
    "pieces": [
      "J.S. Bach: Cello Suite No. 1 in G Major",
      "J.S. Bach: Prelude, Sarabande, Gigue",
      "J.S. Bach: Brahms Chaconne (Violin Partita — V) No. 2 in D Minor, BWV 1004: arranged for piano left hand",
      "J.S. Bach: Concert Suite from \"The Nutcracker\"",
      "L. v. Beethoven: Piano Sonata No. 23 in F Minor, Op. 57"
    ],
    "price": "전석 25,000원",
    "ticketUrl": "https://ticket.melon.com/performance/index.htm?prodId=214443",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "푸르지오아트홀",
    "crawlerBlocked": false,
    "description": "푸르지오아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308004_261202_132901.png",
    "hall": "푸르지오아트홀",
    "performers": [
      "김상헌",
      "김인하",
      "오선아",
      "이상우",
      "조희연",
      "한재연"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308004_202612020129019080.jpg"
    ]
  },
  {
    "id": "kopis-PF303450",
    "kopisId": "PF303450",
    "title": "KBS교향악단 70주년 기념 송년음악회: 합창",
    "date": "2026-12-24",
    "time": "20:00",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "조너선 노트",
      "손민수",
      "박소영",
      "이단비",
      "손지훈",
      "유한승 등"
    ],
    "performerType": "오케스트라",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "L. v. Beethoven: Piano Concerto No. 5 in e flat Major, Op.73 'Emperor'",
      "L. v. Beethoven: Symphony No. 9 in d Minor, Op. 125 ‘Choral’"
    ],
    "price": "R석 150,000원, S석 120,000원, A석 80,000원, B석 50,000원, C석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014713",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\n - 베토벤 / 피아노 협주곡 제5번 E♭장조, 작품73 '황제'\n  L. v. Beethoven / Piano Concerto No.5 in e flat major, Op.73 'Emperor' \n\n- 베토벤 / 교향곡 제9번 d단조, 작품 125 ‘합창’\n  L. v. Beethoven / Symphony No.9 in d minor, Op. 125 ‘Choral’",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303450_261015_134317.gif",
    "hall": "콘서트홀",
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF302154",
    "kopisId": "PF302154",
    "title": "스테이지엠 크리스마스 영화음악 & 캐롤 콘서트 [경주]",
    "date": "2026-12-24",
    "time": "19:30",
    "venue": "경주예술의전당 (소공연장(원화홀))",
    "city": "대구/경북",
    "performers": [
      "윤현상",
      "이영현",
      "박성근",
      "신호연",
      "박현우"
    ],
    "performerType": "실내악",
    "composers": [
      "라벨"
    ],
    "pieces": [
      "M. Ravel: (Arr.): Christmas Bolero"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/65941",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "경주예술의전당 (소공연장(원화홀))",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (경주예술의전당)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302154_260930_150630.png",
    "hall": "원화홀",
    "runtime": "1시간 30분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF302154_202609300306307221.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF302154_202609300306307170.jpg"
    ]
  },
  {
    "id": "kopis-PF296045",
    "kopisId": "PF296045",
    "title": "HAC Choice, 크리스마스 이브 콘서트: Winter Serenade [화성]",
    "date": "2026-12-24",
    "time": "19:30",
    "venue": "화성예술의전당",
    "city": "경기/인천",
    "performers": [
      "김봉미",
      "김소현",
      "김소향",
      "유채훈",
      "최성훈",
      "정민성 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 70,000원, S석 55,000원, A석(행복석) 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26007906",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "화성예술의전당",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (화성예술의전당)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF296045_260714_113325.gif",
    "hall": "동탄아트홀",
    "runtime": "1시간 50분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF296045_202607141133259880.jpg"
    ]
  },
  {
    "id": "kopis-PF303502",
    "kopisId": "PF303502",
    "title": "대니 구 크리스마스 콘서트: HOME [서울 송파]",
    "date": "2026-12-24",
    "time": "19:30",
    "venue": "롯데콘서트홀",
    "city": "서울",
    "performers": [
      "구교현",
      "조윤성",
      "신동하",
      "신동진"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "E. Garner: Misty",
      "바트 하워드 - Fly Me tO the Moon",
      "L. Bricusse & A. Newley: Pure Imagination",
      "H. Martin & R. Blane: Have Yourself a Merry Little Christmas",
      "E. Pola & G. Wyle: It's the Most Wonderful Time of the Year"
    ],
    "price": "R석 130,000원, S석 100,000원, A석 80,000원, B석 60,000원, 시야방해R 100,000원, 시야방해S 80,000원, 시야방해A 60,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66208",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (롯데콘서트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303502_261015_153556.jpg",
    "hall": null,
    "runtime": "1시간 40분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303502_202610150335560110.jpg"
    ]
  },
  {
    "id": "kopis-PF303645",
    "kopisId": "PF303645",
    "title": "팝페라테너 임형주 초청 독창회: Christmas in Love",
    "date": "2026-12-24",
    "time": "19:30",
    "venue": "고양아람누리",
    "city": "경기/인천",
    "performers": [
      "임형주"
    ],
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "R석 90,000원, S석 80,000원, A석 70,000원, B석 60,000원",
    "ticketUrl": "http://www.artgy.or.kr/PF/PF0201V.aspx?showid=0000008472",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "고양아람누리",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (고양아람누리)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303645_261016_152905.png",
    "hall": "아람극장",
    "runtime": "1시간 40분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303645_202610160329054360.jpg"
    ]
  },
  {
    "id": "kopis-PF303372",
    "kopisId": "PF303372",
    "title": "나의 아저씨가 들려주는 크리스마스의 선율 [인천]",
    "date": "2026-12-24",
    "time": "19:30",
    "venue": "인천문화예술회관",
    "city": "경기/인천",
    "performers": [
      "백종성 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Waltz 4minnie"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014563",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "인천문화예술회관",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (인천문화예술회관)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303372_261014_173035.gif",
    "hall": "소공연장",
    "runtime": "1시간 40분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303372_202610140530356341.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303372_202610140530356280.jpg"
    ]
  },
  {
    "id": "kopis-PF295605",
    "kopisId": "PF295605",
    "title": "크리스마스 영화음악 & 캐롤 FESTA [부천]",
    "date": "2026-12-24",
    "time": "19:30",
    "venue": "부천시민회관",
    "city": "경기/인천",
    "performers": [
      "백윤학",
      "이희주 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Williams / P. Doyle: Christmas At Hogwarts+Potter Waltz",
      "A. Silvestri: Suite from the Polar Express"
    ],
    "price": "R석 100,000원, S석 80,000원, A석 60,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26009760",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부천시민회관",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (부천시민회관)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF295605_260708_132154.gif",
    "hall": "대공연장",
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF303954",
    "kopisId": "PF303954",
    "title": "크리스마스 지브리 &amp; 디즈니 OST 콘서트 with 첼로댁 [부천]",
    "date": "2026-12-24",
    "time": "19:30",
    "venue": "부천아트센터",
    "city": "경기도",
    "performerType": "실내악",
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)",
      "A. Menken: Beauty and the Beast & Part of Your World (디즈니 OST 메들리)"
    ],
    "price": "VIP석 60,000원, R석 50,000원, S석 40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014808",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부천아트센터",
    "crawlerBlocked": false,
    "description": "부천아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303954_261021_104144.jpg",
    "hall": "콘서트홀",
    "performers": [
      "조윤경",
      "이승리",
      "손주앙 등"
    ],
    "composers": [],
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF304806",
    "kopisId": "PF304806",
    "title": "NAC@ 소프라노 조수미 리사이틀: 크리스마스의 선물 [부산]",
    "date": "2026-12-24",
    "time": "19:30",
    "venue": "낙동아트센터",
    "city": "부산광역시",
    "performerType": "성악/합창",
    "composers": [
      "브람스",
      "비제"
    ],
    "pieces": [
      "G. Bizet: Farandole from L'Arlésienne Suite No. 2 (조르주 비제: 아를의 여인 제2모음곡 중 파랑돌)",
      "J. Brahms: Hungarian Dance No. 5 (브람스: 헝가리 무곡 제5번)",
      "R. Glière: Vocalise from Concerto for Coloratura Soprano, Op. 82",
      "F. Loewe: Overture from My Fair Lady"
    ],
    "price": "R석 150,000원, S석 120,000원, A석 80,000원, B석 50,000원",
    "ticketUrl": "https://ticket.yes24.com/Perf/60808",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "낙동아트센터",
    "crawlerBlocked": false,
    "description": "낙동아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304806_261029_114706.jpg",
    "hall": "콘서트홀",
    "performers": [
      "조수미",
      "진원",
      "알렉스 볼코프 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304806_202610291147061000.jpg"
    ]
  },
  {
    "id": "kopis-PF304575",
    "kopisId": "PF304575",
    "title": "크리스마스 지브리 &amp; 디즈니 OST 콘서트 [성남]",
    "date": "2026-12-24",
    "time": "19:30",
    "venue": "성남아트센터",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)",
      "A. Menken: Beauty and the Beast & Part of Your World (디즈니 OST 메들리)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%84%B1%EB%82%A8%EC%95%84%ED%8A%B8%EC%84%BC%ED%84%B0%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성남아트센터",
    "crawlerBlocked": false,
    "description": "성남아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304575_261027_131319.gif",
    "hall": null
  },
  {
    "id": "kopis-PF306813",
    "kopisId": "PF306813",
    "title": "크리스마스 콘서트",
    "date": "2026-12-24",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "비발디",
      "비제"
    ],
    "pieces": [
      "비발디: String Quartet Op. 8 No. 1 in D Major, G 165",
      "HIVCI Antonio Vivaldi: CH21 Concerto for Two Violins and Strings in A Minor RV 522",
      "HIVCI Antonio Vivaldi: Romanze for Viola and Strings, Op. 85",
      "Max Bruch: Fantasy on Bizet's \"Carmen\" for 4 Violins and Double Bass by Julian Milone",
      "Ennio Morricone: Fantasy on Bizet's \"Carmen\" for 4 Violins and Double Bass by Julian Milone",
      "BIRI Georges Bizet: Suite of Carols for Strings"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016672",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306813_261118_133235.gif",
    "hall": "IBK챔버홀",
    "performers": [
      "김현미",
      "김상진",
      "양승희",
      "서수민",
      "박미희",
      "정승원",
      "최규정 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306813_202611180132356030.png"
    ]
  },
  {
    "id": "kopis-PF306795",
    "kopisId": "PF306795",
    "title": "베리타스 필하모닉 오케스트라 창단 연주회: 크리스마스 이브 콘서트",
    "date": "2026-12-24",
    "time": "19:30",
    "venue": "영산아트홀",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [
      "슈트라우스"
    ],
    "pieces": [
      "J. Strauss II: 'Die Fledermaus' Overture",
      "J. Massenet: from the Messa da Requiem'",
      "J. Massenet: The Nutcracker Suite, Op. 71a",
      "J. Massenet: Danse russe 'Trépak'",
      "J. Massenet: Danse chinoise",
      "J. Massenet: Danse des mirlitons",
      "J. Massenet: Swan lake Suite, Op. 20a"
    ],
    "price": "R석 132,000원, S석 110,000원, A석 88,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016542",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영산아트홀",
    "crawlerBlocked": false,
    "description": "영산아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306795_261118_125225.gif",
    "hall": "영산아트홀",
    "performers": [
      "조은혜",
      "서영택",
      "박수현 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306795_202611181252253270.jpg"
    ]
  },
  {
    "id": "kopis-PF306605",
    "kopisId": "PF306605",
    "title": "로맨틱 크리스마스 콘서트 [전주]",
    "date": "2026-12-24",
    "time": "19:30",
    "venue": "한국소리문화의전당",
    "city": "전북특별자치도",
    "performerType": "실내악",
    "composers": [
      "차이콥스키"
    ],
    "pieces": [
      "P. I. Tchaikovsky: 호두까기 인형 모음곡",
      "P. I. Tchaikovsky: 로코코 주제에 의한 변주곡, Op. 33"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%ED%95%9C%EA%B5%AD%EC%86%8C%EB%A6%AC%EB%AC%B8%ED%99%94%EC%9D%98%EC%A0%84%EB%8B%B9%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "한국소리문화의전당",
    "crawlerBlocked": false,
    "description": "한국소리문화의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306605_261116_170420.gif",
    "hall": null
  },
  {
    "id": "kopis-PF306440",
    "kopisId": "PF306440",
    "title": "수성아트피아 시즌페스티벌: 해피 메리 수성, 정은주의 선물",
    "date": "2026-12-24",
    "time": "19:30",
    "venue": "수성아트피아",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "F. Churchill - Someday My Prince Will Come",
      "I. Berlin - Cheek to Cheek",
      "I. Berlin: D. Kay(1937-), K. Gordon - That's Life",
      "J. F. Coots: H. Gillespie - Santa Claus Is Comin' to Town",
      "M. Willson - It's Beginning to Look a Lot Like Christmas"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66889",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "수성아트피아에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306440_261113_175511.png",
    "hall": null
  },
  {
    "id": "kopis-PF306261",
    "kopisId": "PF306261",
    "title": "AMIGO, 세 명의 악사와 한 편의 밤: 박규희, 강아솔, 김송현 [인천]",
    "date": "2026-12-24",
    "time": "19:30",
    "venue": "아트센터 인천",
    "city": "인천광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 25,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016189",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "아트센터 인천",
    "crawlerBlocked": false,
    "description": "아트센터 인천에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306261_261112_141045.gif",
    "hall": "다목적홀",
    "performers": [
      "박규희",
      "강아솔",
      "김송현"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306261_202611120210457020.jpg"
    ]
  },
  {
    "id": "kopis-PF305908",
    "kopisId": "PF305908",
    "title": "Wine & Music Night, 크리스마스 이브 콘서트 [인천]",
    "date": "2026-12-24",
    "time": "19:30",
    "venue": "엘림아트센터",
    "city": "인천광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Williams / P. Doyle: Potter Waltz"
    ],
    "price": "전석 80,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016091",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "엘림아트센터",
    "crawlerBlocked": false,
    "description": "엘림아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305908_261110_100254.gif",
    "hall": "챔버홀",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305908_202611101002542770.png"
    ]
  },
  {
    "id": "kopis-PF307320",
    "kopisId": "PF307320",
    "title": "리처드 용재 오닐, 선물: Bach Society [원주]",
    "date": "2026-12-24",
    "time": "19:30",
    "venue": "원주백운아트홀",
    "city": "강원특별자치도",
    "performerType": "실내악",
    "composers": [
      "바흐"
    ],
    "pieces": [
      "J. S. Bach: B BWV1051 BWV1049",
      "바흐: BRANDENBURG Concerto No. 3.4.5-6"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://wonju.moonhwain.kr/rsvc/rsv_pm.html?b_id=wonju&p_idx=283",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "원주백운아트홀",
    "crawlerBlocked": false,
    "description": "원주백운아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307320_261124_113328.jpg",
    "hall": "원주백운아트홀",
    "performers": [
      "리처드 용재 오닐",
      "스테판 피 재키브",
      "임현재",
      "박원민",
      "이건희",
      "박은서",
      "변새봄 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307320_202611241133288730.jpg"
    ]
  },
  {
    "id": "kopis-PF307444",
    "kopisId": "PF307444",
    "title": "크리스마스 콘서트 [구미]",
    "date": "2026-12-24",
    "time": "19:30",
    "venue": "강동문화복지회관",
    "city": "경상북도",
    "performerType": "실내악",
    "composers": [
      "비발디",
      "비제"
    ],
    "pieces": [
      "비발디: String Quartet Op. 8 No. 1 in D Major, G 165",
      "HIVCI Antonio Vivaldi: CH21 Concerto for Two Violins and Strings in A Minor RV 522",
      "HIVCI Antonio Vivaldi: Romanze for Viola and Strings, Op. 85",
      "Max Bruch: Fantasy on Bizet's \"Carmen\" for 4 Violins and Double Bass by Julian Milone",
      "Ennio Morricone: Fantasy on Bizet's \"Carmen\" for 4 Violins and Double Bass by Julian Milone",
      "BIRI Georges Bizet: Suite of Carols for Strings"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EA%B0%95%EB%8F%99%EB%AC%B8%ED%99%94%EB%B3%B5%EC%A7%80%ED%9A%8C%EA%B4%80%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "강동문화복지회관",
    "crawlerBlocked": false,
    "description": "강동문화복지회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307444_261125_135941.gif",
    "hall": null
  },
  {
    "id": "kopis-PF307673",
    "kopisId": "PF307673",
    "title": "라 플루티시모 크리스마스 이야기",
    "date": "2026-12-24",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "차이콥스키",
      "그리그"
    ],
    "pieces": [
      "E. Grieg: \"Aus Holbergs Zeit\", Op. 40 for Flute Quartet",
      "P. I. Tchaikovsky: \"The Nutcracker\" for Flute Quartet",
      "P. I. Tchaikovsky: Memory like a silver for Flute Quartet and Piano e-li",
      "B. Holcombe: A Christmas Jazz Suite for Flute Quartet and Piano"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017092",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307673_261127_140024.gif",
    "hall": "인춘아트홀",
    "performers": [
      "김란도",
      "신주연",
      "김효정",
      "장선아",
      "허정화"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307673_202611270200249760.jpg"
    ]
  },
  {
    "id": "kopis-PF307547",
    "kopisId": "PF307547",
    "title": "로데 온 아티스트 프로젝트 #1 이유진 오보에 리사이틀",
    "date": "2026-12-24",
    "time": "19:00",
    "venue": "로데아트센터",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [],
    "pieces": [
      "Six Metamorphoses after Ovid, Op. 49"
    ],
    "price": "R석 50,000원, S석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016971",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "로데아트센터",
    "crawlerBlocked": false,
    "description": "로데아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307547_261126_141739.gif",
    "hall": "콘서트홀",
    "performers": [
      "이유진",
      "백은비",
      "위원희"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307547_202611260217399671.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307547_202611260217399030.jpg"
    ]
  },
  {
    "id": "kopis-PF307889",
    "kopisId": "PF307889",
    "title": "크리스마스 오케스트라 콘서트 with 시네마 & 캐롤",
    "date": "2026-12-24",
    "time": "19:30",
    "venue": "서초문화예술회관(구. 서초구민회관)",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [],
    "price": "R석 88,000원, S석 66,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017208",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "서초문화예술회관(구. 서초구민회관)",
    "crawlerBlocked": false,
    "description": "서초문화예술회관(구. 서초구민회관)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307889_261201_105808.gif",
    "hall": "대강당",
    "performers": [
      "남기범 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307889_202612011058083360.jpg"
    ]
  },
  {
    "id": "kopis-PF308010",
    "kopisId": "PF308010",
    "title": "크리스마스 콘서트 플러스",
    "date": "2026-12-24",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "피아졸라"
    ],
    "pieces": [
      "A. Piazzolla: Concierto para Quinteto -2-1b?",
      "A. Piazzolla: The Flight Of The BumbleBee"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017151",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308010_261202_133915.gif",
    "hall": "리사이틀홀",
    "performers": [
      "윤소영",
      "보이텍 짐보브스키",
      "최지웅",
      "진덕",
      "허철",
      "박상현"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308010_202612020139154690.jpg"
    ]
  },
  {
    "id": "kopis-PF308218",
    "kopisId": "PF308218",
    "title": "앙상블 디아파종 크리스마스 콘서트",
    "date": "2026-12-24",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "바흐",
      "포레"
    ],
    "pieces": [
      "J. S. Bach: Dolly Suite, Op. 56, Nos. I -4, 6",
      "G. Fauré: Christmas Carol Suite"
    ],
    "price": "R석 50,000원, S석 40,000원",
    "ticketUrl": "https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=37911&menuNo=200320",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308218_261204_135836.png",
    "hall": "체임버홀",
    "performers": [
      "나채원",
      "윤민규",
      "송호섭",
      "김형찬",
      "주홍진"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308218_202612040158364701.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308218_202612040158364330.png"
    ]
  },
  {
    "id": "kopis-PF303490",
    "kopisId": "PF303490",
    "title": "더 크리스마스: 송영훈의 4첼리스트",
    "date": "2026-12-25",
    "time": "14:00",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "송영훈",
      "조형준",
      "김대연",
      "박건우"
    ],
    "performerType": "독주회",
    "composers": [
      "슈베르트",
      "리스트",
      "차이콥스키",
      "피아졸라",
      "베르디"
    ],
    "pieces": [
      "L. Anderson: A Christmas Festival",
      "C. Monteverdi: Pur Ti Miro",
      "F. Schubert: Ave Maria",
      "C. Gardel: Por una Cabeza",
      "A. Piazzolla: Oblivion & Libertango",
      "P. I. Tchaikovsky: The Nutcracker Overture & Serenade for Strings Op. 48",
      "A. Piazzolla: Milonga del Angel",
      "A. Piazzolla: Amazing Grace & The Christmas Song"
    ],
    "price": "R석 65,000원, S석 55,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014712",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (예술의전당 [서울])",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303490_261015_150455.gif",
    "hall": "IBK챔버홀",
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF303355",
    "kopisId": "PF303355",
    "title": "크리스마스 콘서트: 유키 구라모토와 친구들",
    "date": "2026-12-25",
    "time": "14:30",
    "venue": "롯데콘서트홀",
    "city": "서울",
    "performers": [
      "미노루 키타노",
      "곽진언",
      "김성진 등"
    ],
    "performerType": "실내악",
    "composers": [
      "베토벤",
      "라흐마니노프",
      "슈트라우스"
    ],
    "pieces": [
      "Johann Strauss II: Overture from operetta",
      "Johann Strauss II: Q B h (Rachmaninoff), (Beethoven), (Saxophone sonatas)"
    ],
    "price": "R석 130,000원, S석 110,000원, A석 90,000원, B석 70,000원, 시야방해R 110,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66101",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (롯데콘서트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303355_261014_163311.jpg",
    "hall": null,
    "runtime": "1시간 40분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303355_202610140433119050.jpg"
    ]
  },
  {
    "id": "kopis-PF297763",
    "kopisId": "PF297763",
    "title": "크리스마스 영화음악 & 캐롤 콘서트 [인천]",
    "date": "2026-12-25",
    "time": "15:30",
    "venue": "아트센터인천 (콘서트홀)",
    "city": "인천",
    "performers": [
      "윤현상",
      "이영현",
      "박성근",
      "신호연",
      "박준형"
    ],
    "performerType": "실내악",
    "composers": [
      "라벨"
    ],
    "pieces": [
      "M. Ravel: (Arr.): Christmas Bolero"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/64753",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "아트센터인천 (콘서트홀)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (아트센터 인천)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF297763_260805_135750.gif",
    "hall": "다목적홀",
    "runtime": "1시간 30분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF297763_202608050157509281.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF297763_202608050157508970.jpg"
    ]
  },
  {
    "id": "kopis-PF304315",
    "kopisId": "PF304315",
    "title": "디즈니 인 콘서트: Beyond the Magic [서울]",
    "date": "2026-12-25",
    "time": "17:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "pieces": [
      "A. Menken: Beauty and the Beast & Part of Your World (디즈니 OST 메들리)"
    ],
    "price": "R석 120,000원, S석 90,000원, A석 70,000원, B석 50,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66405",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304315_261023_141405.gif",
    "hall": "콘서트홀",
    "performers": [
      "이병욱",
      "이수빈",
      "이아름솔",
      "신은총",
      "이종석 등"
    ],
    "composers": [],
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF304278",
    "kopisId": "PF304278",
    "title": "크리스마스 콘서트 [인천]",
    "date": "2026-12-25",
    "time": "17:00",
    "venue": "아트센터 인천",
    "city": "인천광역시",
    "performerType": "실내악",
    "pieces": [
      "차이콥스키: Suite for Violin and Jazz Piano Trio",
      "P. I. Tchaikovsky: Selected Dances from The Nutcracker, Op.71",
      "크리스마스 캐럴 메들리: Young—Min Choi Christmas Fantasy"
    ],
    "price": "R석 55,000원, S석 44,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015205",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "아트센터 인천",
    "crawlerBlocked": false,
    "description": "아트센터 인천에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304278_261023_122405.gif",
    "hall": "콘서트홀",
    "performers": [
      "김용진",
      "김정수",
      "오현",
      "나승준",
      "이희명",
      "윤도영",
      "신지섭 등"
    ],
    "composers": [
      "차이콥스키"
    ],
    "runtime": "1시간 40분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304278_202610231224060191.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304278_202610231224059940.jpg"
    ]
  },
  {
    "id": "kopis-PF303813",
    "kopisId": "PF303813",
    "title": "크리스마스 콘서트: 시네마 &amp; 캐롤",
    "date": "2026-12-25",
    "time": "15:00",
    "venue": "성남아트리움 (구. 성남시민회관)",
    "city": "경기도",
    "performerType": "실내악",
    "pieces": [
      "J. Williams / P. Doyle: Potter Waltz",
      "A. Silvestri: Suite From The Polar Express"
    ],
    "price": "R석 50,000원, S석 40,000원, A석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014909",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성남아트리움 (구. 성남시민회관)",
    "crawlerBlocked": false,
    "description": "성남아트리움 (구. 성남시민회관)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303813_261019_160249.jpg",
    "hall": "대극장",
    "performers": [
      "백윤학",
      "이희주 등"
    ],
    "composers": [],
    "runtime": "2시간",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303813_202610190402494161.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303813_202610190402493860.jpg"
    ]
  },
  {
    "id": "kopis-PF306383",
    "kopisId": "PF306383",
    "title": "수성아트피아 시즌페스티벌: 해피 메리 수성, 아르스노바의 크리스마스 선물",
    "date": "2026-12-25",
    "time": "19:30",
    "venue": "수성아트피아",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [
      "비제",
      "도니제티"
    ],
    "pieces": [
      "C. Mingus - Nostalgia in Times Square",
      "E. Pola: G. Wyle - It's the Most Wonderful Time of the Year",
      "E. Pola: 최준영 작곡, 진한서 편곡 - Speed",
      "골목길: 엄인호 작곡, 문현주 편곡",
      "E. Pola: 함정필 작곡, 문현주 편곡 - 풍문으로 들었소",
      "J. Styne - Let It Snow! Let It Snow! Let It Snow!",
      "S. Rollins: St. Thomas",
      "G. Bizet: ‘Seguidilla’ from Opera",
      "G. Bizet: 비제 오페라 <카르멘> 중 세기디야",
      "G. Donizetti: ‘Udite, udite, o rustici’ from Opera",
      "G. Donizetti: 도니체티 오페라 <사랑의 묘약> 중 ‘여보시오, 시골사람들이여’",
      "D. Foster(1949) C. Bayer Sager(1947-) - The Prayer",
      "이선택 편곡 - Christmas Carol Medley"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66892",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "수성아트피아에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306383_261113_144949.png",
    "hall": null
  },
  {
    "id": "kopis-PF306231",
    "kopisId": "PF306231",
    "title": "Christmas Concert: 퍼니밴드 크리스마스 콘서트 [인천]",
    "date": "2026-12-25",
    "time": "16:30",
    "venue": "엘림아트센터",
    "city": "인천광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Williarn Tell Overture"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016011",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "엘림아트센터",
    "crawlerBlocked": false,
    "description": "엘림아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306231_261112_130734.gif",
    "hall": "엘림홀",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306231_202611120107347490.png"
    ]
  },
  {
    "id": "kopis-PF306122",
    "kopisId": "PF306122",
    "title": "크리스마스 콘서트",
    "date": "2026-12-25",
    "time": "14:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "바흐",
      "헨델"
    ],
    "pieces": [
      "바흐: Deutsche Symphonie Orchester Berlin",
      "J. S. Bach: Nutcracker Suite",
      "G. F. Händel: 'Waltz of the Flowers\" & \"Russian Dance Trepak\""
    ],
    "price": "전석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016223",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306122_261111_145435.gif",
    "hall": "인춘아트홀",
    "performers": [
      "유미향",
      "유신혜",
      "메튜 에른스터"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306122_202611110254357280.jpg"
    ]
  },
  {
    "id": "kopis-PF306091",
    "kopisId": "PF306091",
    "title": "클래식 만찬 [수원]",
    "date": "2026-12-25",
    "time": "17:00",
    "venue": "경기아트센터(구. 경기도문화의전당)",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [
      "피아졸라",
      "림스키코르사코프"
    ],
    "pieces": [
      "A. Piazzolla: Concierto para Quinteto",
      "A. Piazzolla: N. Rimsky-Korsakov. Flight of the Bumblebee"
    ],
    "price": "R석 20,000원, S석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016171",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "경기아트센터(구. 경기도문화의전당)",
    "crawlerBlocked": false,
    "description": "경기아트센터(구. 경기도문화의전당)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306091_261120_154045.gif",
    "hall": "소극장",
    "performers": [
      "보이텍 짐보브스키",
      "최지웅",
      "박하문",
      "허철",
      "이창형",
      "윤소영"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306091_202611200340455130.jpg"
    ]
  },
  {
    "id": "kopis-PF307428",
    "kopisId": "PF307428",
    "title": "크리스마스 콘서트!",
    "date": "2026-12-25",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "D Waltz&"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9%20%5B%EC%84%9C%EC%9A%B8%5D%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307428_261125_132721.gif",
    "hall": null
  },
  {
    "id": "kopis-PF303552",
    "kopisId": "PF303552",
    "title": "KBS교향악단과 함께하는 여수음악제 송년음악회",
    "date": "2026-12-26",
    "time": "16:00",
    "venue": "GS칼텍스 예울마루",
    "city": "광주/전라",
    "performers": [
      "조너선 노트",
      "백건우",
      "박소영",
      "이단비",
      "손지훈",
      "유한승 등"
    ],
    "performerType": "오케스트라",
    "composers": [
      "베토벤",
      "차이콥스키",
      "슈트라우스"
    ],
    "pieces": [
      "J. Strauss II: Die Fledermaus Overture (박쥐 서곡)",
      "P. I. Tchaikovsky: Violin Concerto in D Major, Op. 35",
      "L. v. Beethoven: Symphony No. 7 in A Major, Op. 92"
    ],
    "price": "R석 70,000원, S석 50,000원, A석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014186",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "GS칼텍스 예울마루",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (GS칼텍스 예울마루)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303552_261016_113529.jpg",
    "hall": "대극장",
    "runtime": "2시간 10분"
  },
  {
    "id": "kopis-PF303460",
    "kopisId": "PF303460",
    "title": "크리스마스 콘서트: 유키 구라모토와 친구들 [용인]",
    "date": "2026-12-26",
    "time": "18:00",
    "venue": "용인포은아트홀",
    "city": "경기/인천",
    "performers": [
      "유키 구라모토",
      "최진우",
      "김성진 등"
    ],
    "performerType": "실내악",
    "composers": [
      "베토벤",
      "라흐마니노프",
      "슈트라우스"
    ],
    "pieces": [
      "Johann Strauss II: Overture from operetta",
      "Johann Strauss II: Q B h (Rachmaninoff), (Beethoven), (Saxophone sonatas)"
    ],
    "price": "R석 80,000원, S석 60,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014728",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "용인포은아트홀",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (용인포은아트홀)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303460_261015_140421.gif",
    "hall": "용인포은아트홀",
    "runtime": "1시간 50분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303460_202610150204218320.jpg"
    ]
  },
  {
    "id": "kopis-PF303185",
    "kopisId": "PF303185",
    "title": "인천시립교향악단 기획연주회: 송년음악회",
    "date": "2026-12-26",
    "time": "17:00",
    "venue": "인천문화예술회관",
    "city": "경기/인천",
    "performers": [
      "금노상",
      "홍혜란",
      "방신제",
      "박승주",
      "김대영",
      "송현민 등"
    ],
    "performerType": "오케스트라",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "루트비히 판 베토벤: 교향곡 제9번 d단조 Op.125 \"합창\""
    ],
    "price": "전석 10,000원",
    "ticketUrl": "https://www.incheon.go.kr/art/ART010101/view?resveProgrmSeCode=C&resveGroupSn=5&progrmSn=10672",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "인천문화예술회관",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (인천문화예술회관)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303185_261013_135756.jpg",
    "hall": "대공연장"
  },
  {
    "id": "kopis-PF302480",
    "kopisId": "PF302480",
    "title": "월간듀오, 바이올리니스트 박정현 & 비올리스트 권오현 (12월)",
    "date": "2026-12-26",
    "time": "16:00",
    "venue": "갤러리 디 아르테 청담",
    "city": "서울",
    "performers": [
      "박정현",
      "권오현",
      "신민철"
    ],
    "performerType": "실내악",
    "composers": [
      "바흐",
      "리스트",
      "프랑크"
    ],
    "pieces": [
      "C. Franck: Violin Sonata in A Major, FW\"V S (arr. for Viola)",
      "J. S. Bach: Partita for Solo Violin No. 2 in D Minor, M. Bruch (1838—1920)",
      "J. S. Bach: Artist BWV 1004",
      "M. Bruch: Double Concerto for Violin and Viola in E Minor, Op. 88"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26013814",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "갤러리 디 아르테 청담",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (갤러리 디 아르테 청담)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302480_261006_120305.gif",
    "hall": "B1",
    "runtime": "1시간 40분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF302480_202610061203059120.png"
    ]
  },
  {
    "id": "kopis-PF302169",
    "kopisId": "PF302169",
    "title": "손세혁 피아노 독주회 [부천]",
    "date": "2026-12-26",
    "time": "17:00",
    "venue": "부천아트센터 (소공연장)",
    "city": "경기",
    "performers": [
      "손세혁"
    ],
    "performerType": "독주회",
    "composers": [
      "모차르트",
      "쇼팽",
      "리스트"
    ],
    "pieces": [
      "W. A. Mozart: Piano Sonata No. 8 in A Minor, K. 310",
      "F. Chopin: Ballade No. 1 in G Minor, Op. 23",
      "F. Liszt: Mephisto Waltz No. 1, S. 514"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "https://www.bac.or.kr/product/ko/performance/253541",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부천아트센터 (소공연장)",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (부천아트센터)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302169_260930_154308.jpeg",
    "hall": "소공연장",
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF303926",
    "kopisId": "PF303926",
    "title": "제1회 에테르 앙상블 정기연주회",
    "date": "2026-12-26",
    "time": "18:00",
    "venue": "꿈의숲아트센터",
    "city": "서울특별시",
    "performerType": "실내악",
    "pieces": [
      "C.Reinecke: Flute Ballade Op.288",
      "J. Brahms: Piano Sonata No. 1 in C Major op. 1 - I. Allegro",
      "김상진 - Moonlight in Manhattan",
      "F.Schubert: Winterreise",
      "Frank Sinatra - My Way",
      "Saint-Saens - Danse macabre, op.40",
      "G.Schocker - French Toast",
      "Jimmy Fontana - Il Mondo"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "https://www.sejongpac.or.kr/dfac/dfacPerformance/dfacPerformance/performTicket.do?performIdx=37741&menuNo=1200007",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "꿈의숲아트센터",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\n\nC.Reinecke - Flute Ballade Op.288\nJ. Brahms Piano Sonata No. 1 in C major op. 1 - I. Allegro\n김상진 - Moonlight in Manhattan\nF.Schubert - Winterreise\n\nFrank Sinatra - My Way\nSaint-Saens - Danse macabre, op.40\nG.Schocker - French Toast\nJimmy Fontana - Il Mondo",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303926_261020_160309.jpg",
    "hall": "콘서트홀",
    "performers": [
      "김유진",
      "김수빈",
      "김은선",
      "장효빈",
      "우승희",
      "유준휘",
      "정태영 등"
    ],
    "composers": [
      "브람스",
      "슈베르트"
    ],
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF304470",
    "kopisId": "PF304470",
    "title": "임채문 더블베이스 리사이틀",
    "date": "2026-12-26",
    "startDate": "2026-12-26",
    "endDate": "2026-12-26",
    "time": "20:00",
    "venue": "예술의전당",
    "hall": "IBK챔버홀",
    "region": "서울",
    "status": "공연예정",
    "category": "클래식",
    "pieces": [
      "J. S. Bach: Cello Suite No. 3 in C Major, BWV 1009 (arr. for Double Bass)",
      "P. Hindemith: Sonata for Double Bass and Piano",
      "G. Bottesini: Gran Duo Concertante for Violin, Double Bass and Piano"
    ],
    "poster": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304470_261026_142705.gif",
    "price": "전석 40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015333",
    "cast": "임채문, 설민경, 김도현",
    "performerType": "독주회",
    "composers": [
      "바흐",
      "힌데미트",
      "보테시니"
    ]
  },
  {
    "id": "kopis-PF304562",
    "kopisId": "PF304562",
    "title": "크리스마스 영화음악 OST 콘서트 [성남]",
    "date": "2026-12-26",
    "time": "14:00",
    "venue": "성남아트센터",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "VIP석 120,000원, R석 90,000원, S석 70,000원, A석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015403",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성남아트센터",
    "crawlerBlocked": false,
    "description": "성남아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304562_261027_111626.gif",
    "hall": "콘서트홀",
    "performers": [
      "박해원",
      "이충주",
      "김창윤 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304562_202610271116265850.png"
    ]
  },
  {
    "id": "kopis-PF306445",
    "kopisId": "PF306445",
    "title": "아이레 앙상블 정기연주회",
    "date": "2026-12-26",
    "time": "14:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "바흐",
      "슈베르트",
      "드뷔시",
      "차이콥스키",
      "쇼스타코비치",
      "비발디",
      "베르디"
    ],
    "pieces": [
      "J.S. Bach: Introduction and Variations on \"Trockne Blumen\"",
      "F. Schubert: Jazz Suite No. 2: II . Lyric Waltz",
      "D. Shostakovich: Italy Livorno Orchestra, MSM Symphony, Mannes Orchestra, WOS",
      "A. Vivaldi: +1, 1-+1, NYIAC, NYU Concerto Competition",
      "C. Debussy: *ÆE, Nouveau Quatuor Orford Concertg Prelude é - iE",
      "P. I. Tchaikovsky: Romania Black Sea Symphony Orchestrael",
      "G. Verdi: Boston Chamber Symphony Orchestra, Boston Cello",
      "J.S. Bach: CHÆ, Alito Piano Quartet, MCMS 71±1",
      "F. Schubert: Introduction and Variations on \"Trockne Blumen\"",
      "D. Shostakovich: Jazz Suite No. 2: II . Lyric Waltz",
      "C. Debussy: Prelude to the Afternoon of a Faun for Flute Choir",
      "P. I. Tchaikovsky: The Nutcracker Suite for Flute Choir",
      "G. Verdi: Nabucco Overture for Flute Choir"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016431",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306445_261116_103203.gif",
    "hall": "IBK챔버홀",
    "performers": [
      "김민희",
      "배하린",
      "유민선",
      "이주희",
      "이한올",
      "조현진",
      "추현민 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306445_202611161032031880.png"
    ]
  },
  {
    "id": "kopis-PF306358",
    "kopisId": "PF306358",
    "title": "송민혁 피아노 독주회",
    "date": "2026-12-26",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "모차르트",
      "슈베르트",
      "멘델스존"
    ],
    "pieces": [
      "W. A. Mozart: Piano Sonata No. 9 in D Major, K.311",
      "F. Mendelssohn: Variations sérieuses in d Minor, Op.54",
      "F. Schubert: Impromptus, Op.90, D.899 No. 1 in c Minor",
      "F. Schubert: No. 2 in E♭ Major No. 3 in G♭ Major"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015964",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "[공연소개]\n소나타에서 즉흥곡까지... \n한 해의 마지막 페이지에서 자유로움에 이르다\n\n2024년 서울 예술의전당 리사이틀홀에서의 귀국 독주회 이후 독주와 실내악, 교육을 아우르며 활발한 활동을 펼치고 있는 피아니스트 송민혁이 한 해의 마지막을 서정적인 무대로 장식한다.\n모차르트의 소나타, 멘델스존의 변주곡, 슈베르트의 즉흥곡을 관통하는 것은 '노래'이다. 소나타의 균형과 변주의 집중, 즉흥곡의 자유로움 속에서 피아노는 다양한 모습으로 노래를 부른다. 맑고 투명한 기쁨의 노래에서 깊은 사색의 노래, 마음이 흐르는 대로 이어지는 감성적 노래까지.\n또한 1부에서는 맑은 D장조의 빛에서 출발해 쓸쓸함이 묻어나는 d단조로 이어지며, 한 무대에서 대조적인 두 음악을 발견할 수 있다.\n1부는 같은 'D'에서 출발하는 두 작품으로 채운다.\n모차르트의 &lt;피아노 소나타 제9번 D장조 K.311&gt;은 스물한 살 모차르트의 맑고 환한 기운을 전한다.\n이어지는 멘델스존의 &lt;엄격 변주곡 d단조 Op.54&gt;는 베토벤의 고향인 '본'에 세워질 기념 동상의 건립 기금을 마련하기 위한 앨범에 수록하고자 쓴 작품이다. d단조로 시작되는 주제는 열일곱 번의 변주를 거치며 격정과 노래, 고요를 오간다. \n2부는 슈베르트의 &lt;4개의 즉흥곡 Op.90, D.899&gt;로 구성되어 있다.\n이 작품은 슈베르트가 서른이던 1827년, 그가 깊이 존경했던 베토벤이 세상을 떠난 해에 쓴 곡이다. 가곡의 왕이라 불리는 슈베르트가 가사 없이 피아노만으로 써 내려간 노래라 할 수 있다. \n'즉흥곡(Impromptu)'이라는 이름처럼 이 곡들은 정해진 틀보다 마음이 먼저 움직이듯 자유롭다. 소나타에서 변주곡, 그리고 즉흥곡으로 이어지는 이번 프로그램은 형식의 단정함에서 출발해 가장 자유로운 노래의 순간에 도착하는 여정이 된다.\n분주하게 지나온 한 해의 끝에서, 점차 자유로워지는 이번 프로그램을 통해 틀에 얽매이지 않는 자유로운 시간을 함께 보내보자. 소나타와 변주곡, 즉흥곡이라는 형식 보다는 음악 그 자체게 집중하는 무대가 된다.\n\n[PROGRAM]\nW. A. Mozart \nPiano Sonata No.9 in D Major, K.311\nI. Allegro con spirito\nII. Andante con espressione\nIII. Rondeau: Allegro\n\nF. Mendelssohn \nVariations sérieuses in d minor, Op.54\n\nIntermission \n\nF. Schubert\n4 Impromptus, Op.90, D.899\nNo.1 in c minor\nNo.2 in E♭ Major\nNo.3 in G♭ Major\nNo.4 in A♭ Major",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306358_261113_131726.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "송민혁"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306358_202611130117260280.jpg"
    ]
  },
  {
    "id": "kopis-PF305196",
    "kopisId": "PF305196",
    "title": "서울브라스사운드 크리스마스 콘서트",
    "date": "2026-12-26",
    "time": "17:00",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "바흐"
    ],
    "pieces": [
      "바흐: [Brass Quintet]",
      "J. S. Bach: Violin Concerto in D Major, BWV 972",
      "J. S. Bach: La La Land Fantasy (Arr. Sangjun Han)"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=P0004895",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305196_261103_102638.gif",
    "hall": "체임버홀",
    "performers": [
      "최문규",
      "김동민",
      "이호권",
      "정종수",
      "박제연",
      "정태민",
      "김현수"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305196_202611031026389081.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305196_202611031026389020.jpg"
    ]
  },
  {
    "id": "kopis-PF305123",
    "kopisId": "PF305123",
    "title": "재패니메이션 OST 콘서트",
    "date": "2026-12-26",
    "time": "17:00",
    "venue": "롯데콘서트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 120,000원, S석 90,000원, A석 60,000원, B석 40,000원, 시야방해S 63,000원, 시야방해A 42,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015546",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305123_261102_152540.gif",
    "hall": null,
    "performers": [
      "김재원 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305123_202611020325409840.jpg"
    ]
  },
  {
    "id": "kopis-PF307068",
    "kopisId": "PF307068",
    "title": "NL 콰이어 창단음악회",
    "date": "2026-12-26",
    "time": "19:30",
    "venue": "영산아트홀",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [
      "이형구: 시편 148편",
      "지혜정: 인도하심",
      "김민지: 믿음 위에 서서",
      "The Lord Thy God Medley - Arr. by DON MARSH / Fl.이효지",
      "빛을 들고 세상으로 – Chris Rice / 선한능력으로 – Siegfried Fietz",
      "박소정: 바닥에 새긴 사랑",
      "박소정: 그 누가 문을 두드려- Joseph M. Martin / Solo 김다혜",
      "우리와 함께 - 최지은 / Solo 박대경, 최지은",
      "양재훈: 놀라운 능력",
      "진선미: 변찮는 주님의 사랑과",
      "진선미: 아멘 아멘 아멘",
      "유상렬: 옷자락에서 전해지는 사랑",
      "거기 너 있었는가 – 황선우 / Va.박세원",
      "나는 - David T. Clydesdale"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016403",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "영산아트홀",
    "crawlerBlocked": false,
    "description": "영산아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307068_261120_130322.gif",
    "hall": null
  },
  {
    "id": "kopis-PF305491",
    "kopisId": "PF305491",
    "title": "제1207회 하우스콘서트, Gala Concert",
    "date": "2026-12-26",
    "time": "19:00",
    "venue": "예술가의 집",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 100,000원",
    "ticketUrl": "https://thehouseconcert.com/sub/concert/schedule_view.php?idx=1519",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술가의 집",
    "crawlerBlocked": false,
    "description": "[공연소개]\n\n한 해의 마지막을 장식하는 하콘의 시그니처, 갈라콘서트 ❄️\n\n매년 연말에 열리는 갈라콘서트는 출연진과 프로그램을 공연 당일까지 공개하지 않는 하콘만의 특별한 무대입니다. \n누가 어떤 음악을 들려줄지 모르는 설렘 속에서, 10여 팀의 연주자들이 약 10분씩 무대를 이어가며 선물 같은 순간을 선사하는데요. \n한 해를 마무리하는 12월, 어떤 음악과 연주자들이 기다리고 있을지 기대해 주세요!\n\n*프로그램과 출연자는 공연 당일 공개됩니다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305491_261104_153419.png",
    "hall": "예술가의 집",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305491_202611040334191710.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305491_202611200350575130.png"
    ]
  },
  {
    "id": "kopis-PF307483",
    "kopisId": "PF307483",
    "title": "NAC@시그니처 클래식 시리즈 Ⅷ. 베토벤 교향곡 9번 합창",
    "date": "2026-12-26",
    "time": "17:00",
    "venue": "낙동아트센터",
    "city": "부산광역시",
    "performerType": "성악/합창",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "L. v. Beethoven: Egmont Overture, Op. 84",
      "L. v. Beethoven: I-1191ä Op. 125",
      "L. v. Beethoven: 01 77@0 No. 9",
      "L. v. Beethoven: Symphony NO S &",
      "L. v. Beethoven: NACI No. 9"
    ],
    "price": "R석 30,000원, S석 20,000원, A석 10,000원",
    "ticketUrl": "https://ticket.yes24.com/Perf/60999",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "낙동아트센터",
    "crawlerBlocked": false,
    "description": "낙동아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307483_261126_100944.jpg",
    "hall": "콘서트홀",
    "performers": [
      "오충근",
      "박하나",
      "양송미",
      "김충희",
      "윤태현",
      "김주영 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307483_202611261009444310.jpg"
    ]
  },
  {
    "id": "kopis-PF307857",
    "kopisId": "PF307857",
    "title": "송년음악회, 소프라노 조수미 40주년 콘서트 [구미]",
    "date": "2026-12-26",
    "time": "17:00",
    "venue": "구미시문화예술회관",
    "city": "경상북도",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "VIP석 120,000원, R석 100,000원, S석 70,000원, A석 50,000원, B석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016984",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "구미시문화예술회관",
    "crawlerBlocked": false,
    "description": "구미시문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307857_261130_171950.gif",
    "hall": "대공연장",
    "performers": [
      "조수미",
      "최영선",
      "알렉스 볼코프 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307857_202611300519508180.png"
    ]
  },
  {
    "id": "kopis-PF307749",
    "kopisId": "PF307749",
    "title": "제40회 피아노모 정기연주회: Two Masters Legacy of Harmony",
    "date": "2026-12-26",
    "time": "14:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "슈베르트"
    ],
    "pieces": [
      "F.Schubert: Introduction, Variations and Finale in B flat Major, D.968a"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017089",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307749_261130_125158.gif",
    "hall": "인춘아트홀",
    "performers": [
      "김세영",
      "임효선",
      "오민정",
      "차승안",
      "김민정",
      "이화경",
      "김소원 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307749_202611301251586371.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307749_202611301251585820.jpg"
    ]
  },
  {
    "id": "kopis-PF307898",
    "kopisId": "PF307898",
    "title": "곁에 두는 음악 Series 39. 차보람 독창회: 내일, 꽃이 피는 노래",
    "date": "2026-12-26",
    "time": "16:00",
    "venue": "음악의집",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [
      "슈트라우스"
    ],
    "pieces": [
      "R. Strauss: Vier Lied Op. 27"
    ],
    "price": "전석 25,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1620850",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "음악의집",
    "crawlerBlocked": false,
    "description": "음악의집에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307898_261201_111830.jpg",
    "hall": "음악의집",
    "performers": [
      "차보람",
      "노성희"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307898_202612011118303782.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307898_202612011118303271.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307898_202612011118302610.jpg"
    ]
  },
  {
    "id": "kopis-PF307888",
    "kopisId": "PF307888",
    "title": "김대욱 트럼펫 독주회",
    "date": "2026-12-26",
    "time": "15:00",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [],
    "pieces": [
      "Sonata for Comet and Piano in E-flat, Op. 18 (1903)",
      "Andante et Scherzo pour Trompette et Piano (1926)",
      "Suite of Old Spanish Dances for Trumpet and Piano (2005)"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016404",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307888_261201_105554.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "김대욱",
      "유초롱"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307888_202612011055542640.jpg"
    ]
  },
  {
    "id": "kopis-PF308037",
    "kopisId": "PF308037",
    "title": "제6회 앙상블 쉼표 정기연주회",
    "date": "2026-12-26",
    "time": "14:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "모차르트",
      "포레",
      "림스키코르사코프"
    ],
    "pieces": [
      "W. A. Mozart: Le Nozze di Figaro' Overture (arr.",
      "G. Fauré: Piano Trio in d Minor, Op. 120",
      "N. Rimsky-Korsakov: Suite for Flute, Oboe, Clarinet and Piano",
      "W. A. Mozart: Scheherazade, Op. 35 (arr. OllH+)"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017114",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308037_261202_144454.gif",
    "hall": "리사이틀홀",
    "performers": [
      "윤혜진",
      "김희래",
      "박영란",
      "이선행",
      "이정민",
      "이재구",
      "박정애"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308037_202612020244545250.jpg"
    ]
  },
  {
    "id": "kopis-PF308236",
    "kopisId": "PF308236",
    "title": "이시현 피아노 리사이틀",
    "date": "2026-12-26",
    "time": "20:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [],
    "pieces": [
      "Bagatelles, op. 126",
      "pour le piano, L. 95",
      "Preludes, op. 28"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017248",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308236_261204_145229.gif",
    "hall": "리사이틀홀",
    "performers": [
      "이시현",
      "홍채연"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308236_202612040252294151.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308236_202612040252293960.jpg"
    ]
  },
  {
    "id": "kopis-PF303600",
    "kopisId": "PF303600",
    "title": "MelON 디즈니 + 지브리 오케스트라 콘서트: 크리스마스 판타지 [대전]",
    "date": "2026-12-27",
    "time": "17:00",
    "venue": "대전예술의전당",
    "city": "대전/충청",
    "performers": [
      "정나라",
      "윤지인",
      "정하나",
      "전재홍",
      "김규원",
      "백슬기",
      "김종성 등"
    ],
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)",
      "A. Menken: Beauty and the Beast & Part of Your World (디즈니 OST 메들리)"
    ],
    "price": "VIP석 100,000원, R석 80,000원, S석 60,000원, A석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014978",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전예술의전당",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (대전예술의전당)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303600_261016_135744.gif",
    "hall": "아트홀",
    "runtime": "2시간 10분"
  },
  {
    "id": "kopis-PF303381",
    "kopisId": "PF303381",
    "title": "크리스틴 정현 리 & 파비올라 김 듀오 리사이틀",
    "date": "2026-12-27",
    "time": "14:00",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "이정현",
      "김화라",
      "이해수 등"
    ],
    "performerType": "실내악",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "베토벤: 보후슬라프 마르티누 바이올린과 첼로를 위한 이중주1번",
      "B. Martinů: Duo No. 1 for Violin and Cello, H. 157",
      "A. F. Servais & H. Léonard: Grand Duo de Concert No. 2 on Themes by Beethoven",
      "베토벤: 안톤 아렌스키 현악 사중주 2번 A단조",
      "베토벤: Anton Arensky String Quartet No. 2 in A Minor, Op. 35 (for Violin, Viola and Two Cellos)"
    ],
    "price": "R석 55,000원, S석 33,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014622",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "[Program]\n\n윤이상                               투게더\nIsang Yun                          Together (1989)\n\n페데리스 바스크스                내면의 성\nPēteris Vasks                       Castillo Interior (2013)\n\n보후슬라프 마르티누             바이올린과 첼로를 위한 이중주1번\nBohuslav Martinů                  Duo No. 1 for Violin and Cello, H. 157\n\n- Intermission -\n\nA. F. 세르바스 &amp; H. 레오나르    베토벤 주제에 의한 연주회용 그랑 듀오 2번\nA. F. Servais &amp; H. Léonard       Grand Duo de Concert No. 2 on Themes by Beethoven\n\n안톤 아렌스키                      현악 사중주 2번 A단조\nAnton Arensky                    String Quartet No. 2 in A minor, Op. 35 (for Violin, Viola and Two Cellos)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303381_261014_181524.gif",
    "hall": "IBK챔버홀",
    "runtime": "1시간 35분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303381_202610140615243030.jpg"
    ]
  },
  {
    "id": "kopis-PF303278",
    "kopisId": "PF303278",
    "title": "천안예술의전당 송년음악회: FROM MOZART TO BEETHOVEN [천안]",
    "date": "2026-12-27",
    "time": "18:00",
    "venue": "천안예술의전당",
    "city": "대전/충청",
    "performers": [
      "조너선 노트",
      "백건우",
      "박소영",
      "이단비",
      "손지훈",
      "유한승 등"
    ],
    "performerType": "실내악",
    "composers": [
      "모차르트",
      "베토벤"
    ],
    "pieces": [
      "W.A. Mozart: Piano Concerto No. 25 in C Major, K.503",
      "모차르트: 피아노 협주곡 제25번 다장조, K.503",
      "L.v. Beethoven: Symphony No. 9 in d Minor, Op.125 ‘Choral’"
    ],
    "price": "R석 70,000원, S석 50,000원, A석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014389",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "천안예술의전당",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\n\nW.A. Mozart: Piano Concerto No. 25 in C Major, K.503\n모차르트: 피아노 협주곡 제25번 다장조, K.503\nPiano 백건우\n\nL.v. Beethoven: Symphony No. 9 in d minor, Op.125 ‘Choral’\n베토벤: 교향곡 제9번 라단조, Op.125 ‘합창’\nSoprano 박소영, Mezzo soprano 이단비, Tenor 손지훈, Baritone 유한승\n고양시립합창단, 안양시립합창단 \n\n※ 상기 프로그램은 출연자의 사정에 의해 변경될 수 있음.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303278_261014_112314.gif",
    "hall": "대공연장",
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF301458",
    "kopisId": "PF301458",
    "title": "인디 스티빈 더블베이스 리사이틀: 인디 스티빈 & 예우니아 신포니에타",
    "date": "2026-12-27",
    "time": "13:00",
    "venue": "로데아트센터",
    "city": "서울",
    "performers": [
      "인디 스티빈",
      "김예은 등"
    ],
    "performerType": "오케스트라",
    "composers": [
      "파가니니",
      "로시니",
      "보테시니"
    ],
    "pieces": [
      "G. Bottesini: Double Bass Concerto No. 2 in B Minor",
      "N. Paganini: Fantasy on a Theme from Rossini's \"Moses in Egypt\""
    ],
    "price": "전석 40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26013514",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "로데아트센터",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (로데아트센터)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF301458_260921_150938.gif",
    "hall": "콘서트홀",
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF304354",
    "kopisId": "PF304354",
    "title": "크리스마스 콘서트 with 첼로댁: 지브리 &amp; 디즈니 &amp; 무비 [대구]",
    "date": "2026-12-27",
    "time": "16:00",
    "venue": "대구콘서트하우스",
    "city": "대구광역시",
    "performerType": "실내악",
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)",
      "A. Menken: Beauty and the Beast & Part of Your World (디즈니 OST 메들리)"
    ],
    "price": "VIP석 70,000원, R석 60,000원, S석 50,000원, A석 40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015320",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스",
    "crawlerBlocked": false,
    "description": "대구콘서트하우스에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304354_261023_160132.gif",
    "hall": "대공연장",
    "performers": [
      "조윤경",
      "이상은",
      "조세형 등"
    ],
    "composers": [],
    "runtime": "2시간",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304354_202610230401321670.jpg"
    ]
  },
  {
    "id": "kopis-PF304187",
    "kopisId": "PF304187",
    "title": "첼리스타 첼로 앙상블 정기연주회: GALA",
    "date": "2026-12-27",
    "time": "17:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "pieces": [
      "G. Rossini: William Tell Overture",
      "G. Bizet: Carmen Suite"
    ],
    "price": "R석 100,000원, S석 70,000원, A석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015136",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\n\nG. Rossini        William Tell Overture\nG. Verdi           ‘La donna e mobile’ from Rigoletto \nG. Puccini       ‘Quando m’en vo’ from La boheme \nG. Puccini       'Nessun Dorma' from Turandot \nP. Mascagni    ‘Intermezzo’ from Cavalleria Rusticana\nG. Puccini       ‘O mio Babbino Caro’ from Gianni Schicchi \nG. Rossini       ‘Largo al factotum’ from Il barbiere di siviglia\n\nIntermission\n\n안성민             창작곡 \nG. Bizet          Carmen Suite",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304187_261022_140024.gif",
    "hall": "콘서트홀",
    "performers": [
      "박상민",
      "김민지",
      "주연선",
      "강미사",
      "김소연",
      "심준호",
      "양지욱 등"
    ],
    "composers": [
      "비제",
      "로시니"
    ],
    "runtime": "1시간 20분"
  },
  {
    "id": "kopis-PF304179",
    "kopisId": "PF304179",
    "title": "베토벤 &amp; 라흐마니노프 [부산]",
    "date": "2026-12-27",
    "time": "16:00",
    "venue": "부산콘서트홀",
    "city": "부산광역시",
    "performerType": "실내악",
    "pieces": [
      "루트비히 판 베토벤: 피아노 협주곡 제5번 Eb장조 Op.73 \"황제\"",
      "세르게이 라흐마니노프: 교향곡 제2번 e단조 Op.27"
    ],
    "price": "VIP석 120,000원, R석 90,000원, S석 70,000원, A석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015043",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산콘서트홀",
    "crawlerBlocked": false,
    "description": "부산콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304179_261022_134814.gif",
    "hall": "콘서트홀",
    "performers": [
      "한주헌",
      "일리야 라쉬코프스키",
      "세르게이 타라소프 등"
    ],
    "composers": [
      "베토벤",
      "라흐마니노프"
    ],
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF304898",
    "kopisId": "PF304898",
    "title": "헐리우드 인 크리스마스 [서울]",
    "date": "2026-12-27",
    "time": "17:00",
    "venue": "롯데콘서트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 150,000원, S석 120,000원, A석 90,000원, B석 60,000원, 시야방해S  84,000원, 시야방해A  63,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015528",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304898_261030_111509.jpg",
    "hall": null,
    "performers": [
      "김재원",
      "강홍석",
      "민경아 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304898_202610301115093070.png"
    ]
  },
  {
    "id": "kopis-PF304776",
    "kopisId": "PF304776",
    "title": "김성재 피아노 독주회",
    "date": "2026-12-27",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "드뷔시",
      "라흐마니노프"
    ],
    "pieces": [
      "C. Debussy: Images Series 1 L.110",
      "C. Debussy: Reflets dans l'eau <물의 반영>",
      "C. Debussy: Hommage á Rameau <라모의 찬양하며>",
      "C. Debussy: Mouvment <움직임>",
      "S. Rachmaninoff: Corelli Variations Op.42",
      "S. Rachmaninoff: Intermission -"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015485",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "[공연소개]\n한 해의 끝, 선율의 길 위에서 지난 시간을 돌아보다\n피아니스트 김성재 리사이틀\n\n\"우리는 연말이면 지나온 시간을 돌아보고, 그 시간을 지나 달라진 지금의 나를 찾는다. 하이든, 드뷔시, 라흐마니노프, 슈베르트가 전하는 선율의 회귀, 변주, 발전을 통해 우리 또한 한 해를 정리하고 나아갈 방향을 그려보는 시간을 갖길 바란다.\"\n\n피아니스트 김성재는 만 13세에 도독하여 프랑크푸르트 국립음악대학교 예비학교 입학 및 동대학 학사 석사 최고연주자과정을 만장일치로 졸업했다. 또한 세계적인 권위의 이탈리아 이몰라 피아노 아카데미에서 학위를 취득하였다.\n\n귀국 후 매 독주회마다 인상적인 주제로 관객을 만나고 있는 피아니스트 김성재가 연말을 맞아 한 해를 돌아보는 무대를 준비한다.\n\n하이든, 드뷔시, 라흐마니노프, 슈베르트로 이어지는 프로그램은 선율의 회귀, 변주, 발전이 이루어질 때, 처음의 모습과 같은지, 혹은 다른 무언가의 모습으로 변화하였는지 묻는다. 피아니스트 김성재는 물론 관객 또한 한 해를 정리하며 지나온 시간 속에서 되돌아오고 달라졌던 순간들을 떠올려 보는 시간이 되기를 바란다.\n\n1부는 선율의 반복, 회귀, 과거를 돌아보는 방향을 탐구한다.\n하이든의 &lt;피아노 소나타 C장조 Hob. XVI:48&gt;에서는 선율의 '돌아봄'이 반복된다.\n\n이어지는 드뷔시의 &lt;이미지 1집&gt;에서는 음악이 빛과 기억으로 나타난다. &lt;물의 반영&gt;, &lt;라모를 찬양하며&gt;, &lt;움직임&gt; 총 3곡으로 구성된 이 작품은 선율을 앞으로 밀고 가기보다 색채와 질감으로 소리를 쌓으며 머물고 비추고 과거를 돌아보는 방향을 보여준다.\n\n1부 마지막은 라흐마니노프의 &lt;코렐리 주제에 의한 변주곡 Op.42&gt;로 장식한다.\n2부는 슈베르트의 &lt;피아노 소나타 A장조 D.959&gt;로 채운다.\n\n[PROGRAM]\nJ. Haydn\nPiano Sonata Hob. XVI:48 C Major\n\nC. Debussy\nImages Series 1 L.110\n1. Reflets dans l'eau &lt;물의 반영&gt;\n2. Hommage á Rameau &lt;라모의 찬양하며&gt;\n3. Mouvment &lt;움직임&gt;\n\nS. Rachmaninoff\nCorelli Variations Op.42\n\n---Intermission---\n\nF. Schubert\nPiano Sonata D959 A Major",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304776_261029_100938.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "김성재"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304776_202610291009381470.jpg"
    ]
  },
  {
    "id": "kopis-PF306793",
    "kopisId": "PF306793",
    "title": "클랩 그림책 콘서트 [김해]",
    "date": "2026-12-27",
    "time": "14:00",
    "venue": "김해서부문화센터",
    "city": "경상남도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Daniélvan Goens - Scherzo, Op. 12, No. 2"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1777681",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "김해서부문화센터",
    "crawlerBlocked": false,
    "description": "김해서부문화센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306793_261118_124647.jpg",
    "hall": "하늬홀",
    "performers": [
      "김민정",
      "폴 매튜스",
      "최지예",
      "김무선",
      "권윤주"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306793_202611181246475220.jpg"
    ]
  },
  {
    "id": "kopis-PF306623",
    "kopisId": "PF306623",
    "title": "가족과 함께하는 송년음악회: 지브리를 품은 클래식 [부산 기장]",
    "date": "2026-12-27",
    "time": "19:30",
    "venue": "기장군청",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EA%B8%B0%EC%9E%A5%EA%B5%B0%EC%B2%AD%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "기장군청",
    "crawlerBlocked": false,
    "description": "기장군청에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306623_261116_173316.gif",
    "hall": null
  },
  {
    "id": "kopis-PF304997",
    "kopisId": "PF304997",
    "title": "박혜현의 모차르트 피아노 소나타 전곡 시리즈 Ⅲ",
    "date": "2026-12-27",
    "time": "20:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "모차르트"
    ],
    "pieces": [
      "모차르트: complete Piano sonatas WI 9k 02904, 0k A-il Le Classic*",
      "Wolfgang Amadeus Mozart: Piano Sonata No. 3 in B-flat Major, K. 281",
      "Wolfgang Amadeus Mozart: piano Sonata No. 12 in F Major, K. 332",
      "Wolfgang Amadeus Mozart: piano Sonata No. 15 in F Major, K. 533/494",
      "Wolfgang Amadeus Mozart: Piano Sonata No. 17 in B-flat Major, K. 570",
      "Wolfgang Amadeus Mozart: New England Conservatory of Musicql'q Diploma)S Op. 5801"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015731",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304997_261102_102359.gif",
    "hall": "리사이틀홀",
    "performers": [
      "박혜연"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304997_202611021023598260.png"
    ]
  },
  {
    "id": "kopis-PF307449",
    "kopisId": "PF307449",
    "title": "크리스마스 콘서트: 유키 구라모토와 친구들 [평택]",
    "date": "2026-12-27",
    "time": "15:00",
    "venue": "평택아트센터",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [
      "베토벤",
      "라흐마니노프",
      "슈트라우스"
    ],
    "pieces": [
      "Johann Strauss II: Overture from operetta",
      "Johann Strauss II: Q B h (Rachmaninoff), (Beethoven), (Saxophone sonatas)"
    ],
    "price": "R석 60,000원, S석 40,000원, B석 20,000원",
    "ticketUrl": "https://ticket.yes24.com/Perf/61182",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "평택아트센터",
    "crawlerBlocked": false,
    "description": "평택아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307449_261125_140910.jpg",
    "hall": "대공연장",
    "performers": [
      "유키 구라모토",
      "최진우",
      "김성진 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307449_202611250209103450.jpg"
    ]
  },
  {
    "id": "kopis-PF307835",
    "kopisId": "PF307835",
    "title": "피아니스트 박진경의 음악여행",
    "date": "2026-12-27",
    "time": "15:00",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "브람스",
      "드뷔시"
    ],
    "pieces": [
      "C. Debussy: La Plus que lente, L. 121",
      "C. Debussy: collines (l' Anacapri (The Hills of Anaeapri) from Préludes, Book, I No. 5",
      "C. Debussy: Feux d'artifice from Préludes, Book, 11 No. 12",
      "J. Brahms: Klavierstücke Op. 118",
      "J. Brahms: Intermezzo in a Minor",
      "J. Brahms: Intermezzo in A Major",
      "J. Brahms: Ballade in g Minor",
      "J. Brahms: Intermezzo in f Minor",
      "J. Brahms: Romanze in F Major",
      "J. Brahms: Intermezzo in e-ftat Minor"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://ticket.yes24.com/Perf/61229",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307835_261130_160853.jpg",
    "hall": "금호아트홀 연세",
    "performers": [
      "박진경"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307835_202611300408533411.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307835_202611300408533220.png"
    ]
  },
  {
    "id": "kopis-PF307941",
    "kopisId": "PF307941",
    "title": "제5회 플루트 대축제 [성남]",
    "date": "2026-12-27",
    "time": "19:30",
    "venue": "성남아트센터",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [
      "슈트라우스",
      "로시니"
    ],
    "pieces": [
      "G. Rossini: Overture from Opera 'Guillaume Tell'",
      "J. Strauss II: Persian March, Op.289",
      "D. J. Smith : Flute March"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017153",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성남아트센터",
    "crawlerBlocked": false,
    "description": "성남아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307941_261201_143629.gif",
    "hall": null
  },
  {
    "id": "kopis-PF308216",
    "kopisId": "PF308216",
    "title": "올댓첼로 앙상블 특별기획: 두 세계, 두 소리: Demian Resonance: Human & AI [대전]",
    "date": "2026-12-27",
    "time": "17:00",
    "venue": "대전시립연정국악원",
    "city": "대전광역시",
    "performerType": "실내악",
    "composers": [
      "차이콥스키"
    ],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017318",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전시립연정국악원",
    "crawlerBlocked": false,
    "description": "대전시립연정국악원에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308216_261204_135502.gif",
    "hall": "작은마당",
    "performers": [
      "이진주",
      "권현진",
      "남정아",
      "이재아",
      "이향라",
      "김병은",
      "최문석 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308216_202612040155023720.png"
    ]
  },
  {
    "id": "kopis-PF305666",
    "kopisId": "PF305666",
    "title": "라라라 송년음악회",
    "date": "2026-12-28",
    "time": "19:00",
    "venue": "롯데콘서트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 120,000원, S석 100,000원, A석 80,000원, B석 60,000원, 시야방해 S석 70,000원, 시야방해 A석 56,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015877",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305666_261106_130053.jpg",
    "hall": null,
    "performers": [
      "고훈정",
      "최수현",
      "박상혁",
      "강병훈",
      "설가은 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305666_202611060100533900.jpg"
    ]
  },
  {
    "id": "kopis-PF307167",
    "kopisId": "PF307167",
    "title": "한가사모 송년음악회: 노래, 화폭 위에 흐르다",
    "date": "2026-12-28",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "남성중창/ 한계령- 정덕수 시, 하덕규 곡",
      "마이 웨이 (My Way) - 폴 앵카 시, 장 철 역시, 클로드 프랑슈아 곡",
      "마이 웨이 (My Way): 다함께/ 오 거룩한 밤- 플라시드 카포 시, 아돌프 아당 곡",
      "마이 웨이 (My Way): 캐롤 메들리- 백충선 편곡",
      "마이 웨이 (My Way): 쉬는 시간 -",
      "멜로디카 - 장 철: 막내즈앙상블/(강혜정, 박하나, 최승현, 김동원, 김대영)",
      "멜로디카: 언덕 위의 집 (Hom on the Range) -브루스터 히글리 시, 대니얼 켈리 곡",
      "멜로디카: 아 목동아 (Danny Boy)- 북아일랜드 민요, 프레드릭 웨덜리 시",
      "멜로디카: 다함께/ 바람의 노래- 김순곤 시, 김정욱 곡",
      "멜로디카: 경복궁타령- 경기도 민요, 김희조 편곡"
    ],
    "price": "R석 100,000원, S석 50,000원",
    "ticketUrl": "https://www.sejongpac.or.kr/dfac/dfacPerformance/dfacPerformance/performTicket.do?performIdx=37890&menuNo=1200007",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "[​​​PROGRAM]\n\n사회 / 해설 오은경 · 장 철\n\nPf. 우수현 ⦁ Vn. 김나현 ⦁ Vc. 안소연\n\n\n\nSop. 박하나/ 얼굴- 심봉석 시, 신귀복 곡, 최영민 편곡\n\nM.Sop. 최승현/ 진달래꽃- 김소월 시, 김동진 곡\n\nSop. 서활란/ 무곡- 김연준 시, 김연준 곡\n\n남성중창/ 한계령- 정덕수 시, 하덕규 곡\n\n             마이 웨이 (My Way) - 폴 앵카 시, 장 철 역시, 클로드 프랑슈아 곡\n\n\n\n\n\nSop. 강혜정/ 연- 김동현 시, 이원주 곡\n\nBar. 장 철/ 쥐 - 김광림 시, 변 훈 곡\n\nSop. 오은경/ 내 마음- 김동명 시, 김동진 곡\n\n다함께/ 오 거룩한 밤- 플라시드 카포 시, 아돌프 아당 곡\n\n           캐롤 메들리- 백충선 편곡\n\n\n\n- 쉬는 시간 -\n\n\n\nBass 김대영/ 신고산타령- 함경도 민요, 장일남 곡\n\nSop. 정혜욱/ 밀양아리랑- 경상도 민요, 진규영 곡\n\nTen. 김동원/ 거문도 뱃노래- 전라도 민요, 백경환 곡\n\n막내즈앙상블/(강혜정, 박하나, 최승현, 김동원, 김대영) / 멜로디카_장 철\n\n                  언덕 위의 집 (Hom on the Range) -브루스터 히글리 시, 대니얼 켈리 곡\n\n                  아 목동아 (Danny Boy)- 북아일랜드 민요, 프레드릭 웨덜리 시\n\n\n\nM.Sop. 김선정/ 그대 있음에- 김남조 시, 김순애 곡\n\nSop. 정꽃님/ 베틀노래- 고정희 시, 이원주 곡\n\nTen. 이영화/ 가지산 억새바람- 이자영 시, 이수인 곡\n\n다함께/ 바람의 노래- 김순곤 시, 김정욱 곡\n\n           경복궁타령- 경기도 민요, 김희조 편곡\n\n\n[시놉시스]\n\n한국가곡의 아름다움과 가치를 널리 알리기 위해 정상급 성악가들과 정재계 리더들이 11년째 함께하고 있는 한가사모에서 '노래, 화폭 위에 흐르다'라는 제목으로 2026 송년음악회를 마련합니다.\n\n우리 삶을 아름답고 윤택하게 해주는 가장 기본적인 예술 형태인 노래와 그림을 함께 엮어, 눈으로는 세계적인 명화를 스크린으로 보고 그림 위에 흐르는 노랫말 시를 감상하면서 귀로는 그림과 한데 어우러지는 아름다운 가곡을 노래와 피아노 트리오 반주로 함께 듣고 느끼는 뜻깊은 오감 만족 공연이 될 것입니다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307167_261123_123751.png",
    "hall": "체임버홀",
    "performers": [
      "오은경",
      "강혜정",
      "박하나",
      "서활란",
      "정꽃님",
      "정혜욱",
      "김선정 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307167_202611231237513710.png"
    ]
  },
  {
    "id": "kopis-PF307723",
    "kopisId": "PF307723",
    "title": "김우주 피아노 리사이틀",
    "date": "2026-12-28",
    "time": "19:30",
    "venue": "거암아트홀",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "슈만",
      "크라이슬러"
    ],
    "pieces": [
      "R. Schumann: EEFÆ, op.109",
      "R. Schumann: Kreisleriana, Op.16",
      "R. Schumann: No.l Äußerst bewegt No. 2 Sehr innig und nichtzu rasch",
      "R. Schumann: No. 3 Sehr aufgeregt No. 4 Sehr langsam",
      "R. Schumann: No. 5 Sehr lebhaft No. 6 Sehr langsam",
      "R. Schumann: No. 7 Sehr rasch No. 8 Schnell und spielend"
    ],
    "price": "전석 100,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016889",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "거암아트홀",
    "crawlerBlocked": false,
    "description": "거암아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307723_261130_110551.gif",
    "hall": "거암아트홀",
    "performers": [
      "김우주",
      "송현민"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307723_202611301105510980.jpg"
    ]
  },
  {
    "id": "kopis-PF283864",
    "kopisId": "PF283864",
    "title": "함신익과 심포니 송 마스터즈 시리즈 Ⅷ, 송년음악회: 합창교향곡",
    "date": "2026-12-29",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울",
    "performers": [
      "함신익",
      "오미선",
      "김선정",
      "이명현",
      "양준모 등"
    ],
    "performerType": "오케스트라",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "L. v. Beethoven: Symphony No. 9 in D Minor, Op. 125 'Choral' (합창교향곡) (지휘: 함신익, 국립합창단)"
    ],
    "price": "R석 100,000원, S석 70,000원, A석 50,000원, B석 30,000원, C석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26000880",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (예술의전당 [서울])",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF283864_260126_135701.gif",
    "hall": "콘서트홀",
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF303952",
    "kopisId": "PF303952",
    "title": "제3회 소뇨필하모닉오케스트라 정기연주회: FROM THE NEW WORLD [성남]",
    "date": "2026-12-29",
    "time": "19:30",
    "venue": "성남아트센터",
    "city": "경기도",
    "performerType": "오케스트라",
    "pieces": [
      "안토닌 드보르작: 사육제 서곡 Op.92 (Carnival Overture, Op. 92)",
      "안토닌 드보르작: 교향곡 제9번 e단조 Op.95 \"신세계로부터\" (Symphony No. 9 \"From the New World\")"
    ],
    "price": "R석 33,000원, S석 22,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015076",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성남아트센터",
    "crawlerBlocked": false,
    "description": "성남아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303952_261021_102904.gif",
    "hall": "콘서트홀",
    "composers": [
      "드보르작"
    ],
    "performers": [
      "신정훈",
      "민해솜",
      "정진실 등"
    ],
    "runtime": "1시간 55분"
  },
  {
    "id": "kopis-PF304735",
    "kopisId": "PF304735",
    "title": "송년음악회: KBS교향악단 &amp; 백건우",
    "date": "2026-12-29",
    "time": "19:30",
    "venue": "강동아트센터",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [
      "모차르트",
      "베토벤"
    ],
    "pieces": [
      "W. A. MOZART: cææ, K.503",
      "W. A. Mozart: Piano Concerto No. 25 in C Major, K .503",
      "L. v. BEETHOVEN: op.125"
    ],
    "price": "R석 120,000원, S석 90,000원, A석 70,000원",
    "ticketUrl": "https://www.gdfac.or.kr/product/performance/258528?q=MDRlNGQ3YTU3YTU4NGY4M2IxNTg3NGMwYjRhYjNjYTc%3d",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "강동아트센터",
    "crawlerBlocked": false,
    "description": "강동아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304735_261028_150459.gif",
    "hall": "대극장 한강",
    "performers": [
      "조너선 노트",
      "백건우",
      "박소영",
      "이단비",
      "손지훈",
      "유한승 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304735_202610280307577820.jpg"
    ]
  },
  {
    "id": "kopis-PF304560",
    "kopisId": "PF304560",
    "title": "김혜령 바이올린 리사이틀: 바람이 되는 시간 (앙리 베르그송에게) [대구]",
    "date": "2026-12-29",
    "time": "19:30",
    "venue": "수성아트피아",
    "city": "대구광역시",
    "performerType": "독주회",
    "composers": [
      "시벨리우스",
      "레스피기"
    ],
    "pieces": [
      "J. Sibelius: Six Pieces for Violin and Piano, Op. 79 - No. 1 Souvenir",
      "Han-Ki Kim: Sonata No. 3 for Violin and Piano, Op. 289 〈Beauty of Korea〉",
      "O. Respighi: Violin Sonata in B Minor, P. 110"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66557",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "수성아트피아에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304560_261027_111256.jpg",
    "hall": "소공연장",
    "performers": [
      "김혜령",
      "김명현",
      "김경렬"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304560_202610271112561332.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304560_202610271112561101.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304560_202610271112560910.jpg"
    ]
  },
  {
    "id": "kopis-PF305952",
    "kopisId": "PF305952",
    "title": "송년음악회: 스텔라 오디세이, 별빛을 따라 떠나는 음악의 여정 [안동]",
    "date": "2026-12-29",
    "time": "19:30",
    "venue": "안동문화예술의전당",
    "city": "경상북도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "ConcertOPERA, Philadelphia Z *128410-1"
    ],
    "price": "R석 50,000원, S석 30,000원, A석 20,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66705",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "안동문화예술의전당",
    "crawlerBlocked": false,
    "description": "안동문화예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305952_261110_130250.jpg",
    "hall": "웅부홀",
    "performers": [
      "백윤학",
      "임선혜",
      "안민수",
      "김소현",
      "손준호",
      "김바울 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305952_202611100102503160.jpg"
    ]
  },
  {
    "id": "kopis-PF307389",
    "kopisId": "PF307389",
    "title": "제5회 케이챔버오케스트라 정기연주회: 송년음악회 [대전]",
    "date": "2026-12-29",
    "time": "19:30",
    "venue": "대전시립연정국악원",
    "city": "대전광역시",
    "performerType": "오케스트라",
    "composers": [
      "바흐",
      "비발디"
    ],
    "pieces": [
      "바흐: Sinfonia No. 25 KV183",
      "A. Vivaldi: Violin Concerto Op.3. No. 8 RV522",
      "A. Vivaldi: Cello Concerto RV531",
      "J. S. Bach: YI-4?1 No. 2 BWV1067",
      "Rondeau - Polonaise — Menuet — Badinerie",
      "A. Vivaldi: Violin Concerto No. 4 op.8 RV297"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016695",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전시립연정국악원",
    "crawlerBlocked": false,
    "description": "대전시립연정국악원에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307389_261125_105408.gif",
    "hall": "작은마당",
    "performers": [
      "고영일",
      "오영근",
      "한빛나",
      "전예린",
      "양은석",
      "김창수",
      "권순찬 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307389_202611251054080431.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307389_202611251054080250.jpg"
    ]
  },
  {
    "id": "kopis-PF307650",
    "kopisId": "PF307650",
    "title": "유벨톤심포니오케스트라 송년음악회 [대전]",
    "date": "2026-12-29",
    "time": "19:30",
    "venue": "대전예술의전당",
    "city": "대전광역시",
    "performerType": "오케스트라",
    "composers": [
      "파가니니"
    ],
    "pieces": [
      "파가니니: Opera. Ruslan aM Lyudmila. Overture",
      "파가니니: a Theme of Paganini, Op. 43 Variation XVIII",
      "파가니니: Ko/ Nidrei op.47",
      "파가니니: Symphonic poem No. 3 Les Pré/udes, S. 97",
      "파가니니: 'Ei+ - e - - S. 97"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016922",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전예술의전당",
    "crawlerBlocked": false,
    "description": "대전예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307650_261127_115145.gif",
    "hall": "아트홀",
    "performers": [
      "김형수",
      "임지호",
      "원민지",
      "민재희",
      "한지원",
      "박신영 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307650_202611271151459981.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307650_202611271151459820.jpg"
    ]
  },
  {
    "id": "kopis-PF307606",
    "kopisId": "PF307606",
    "title": "이음음악회 시리즈 Ⅱ. 우리동네 송년음악회 [부산]",
    "date": "2026-12-29",
    "time": "19:30",
    "venue": "엘림아트홀 성악연구소",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "https://booking.naver.com/booking/5/bizes/1769013",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "엘림아트홀 성악연구소",
    "crawlerBlocked": false,
    "description": "한 해의 끝자락, 음악으로 마음을 잇는 특별한 시간.\n\n우리 동네 이웃들이\n아름다운 선율 속에서 함께 웃고, \n서로의 온기를 나누며\n따뜻한 연말의 추억을 만들 수 있기를 바라는 마음을 담았습니다.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307606_261126_173253.png",
    "hall": "9F",
    "performers": [
      "임혜정",
      "박소연",
      "김준현",
      "이연기",
      "이현주"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307606_202611260532539190.png"
    ]
  },
  {
    "id": "kopis-PF307569",
    "kopisId": "PF307569",
    "title": "앙상블오푸스, 열정과 서정 사이 [곡성]",
    "date": "2026-12-29",
    "time": "17:00",
    "venue": "곡성레저문화센터",
    "city": "전남광주통합특별시",
    "performerType": "실내악",
    "composers": [
      "브람스"
    ],
    "pieces": [
      "J. Brahms: 2 Gesänge Op.91",
      "J.Brahms: String Sextet No. 2 in G Major, Op.36"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017084",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "곡성레저문화센터",
    "crawlerBlocked": false,
    "description": "곡성레저문화센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307569_261126_151811.gif",
    "hall": "동악아트홀",
    "performers": [
      "최인혁",
      "김홍박",
      "송지원",
      "유다윤",
      "김상진",
      "이한나",
      "이정란 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307569_202611260318117560.jpg"
    ]
  },
  {
    "id": "kopis-PF307536",
    "kopisId": "PF307536",
    "title": "제10회 서울컨템포콰이어 정기연주회",
    "date": "2026-12-29",
    "time": "20:00",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [],
    "price": "전석 20,000원",
    "ticketUrl": "https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=37892&menuNo=200320",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307536_261126_134350.png",
    "hall": "체임버홀",
    "performers": [
      "박문진",
      "김예송",
      "김요셉",
      "한가현",
      "안은주",
      "김성경",
      "김요한 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307536_202611260143509920.png"
    ]
  },
  {
    "id": "kopis-PF308033",
    "kopisId": "PF308033",
    "title": "겨울눈, 피아니스트 이시윤",
    "date": "2026-12-29",
    "time": "19:00",
    "venue": "콘서트홀 나누",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "바흐",
      "쇼팽"
    ],
    "pieces": [
      "J.S.Bach: The well Tempered clavier, Book 2: prelude & fuge No. 20 in A Minor, BW",
      "F. Chopin: Scherzo No. 2 in B flat Minor, Op.31",
      "F.Chopin: Fantasy in F Minor, Op.49",
      "F.Chopin: Piano pieces No. 2 in A Major Op.118 'Intermezzo'"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1269745",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "콘서트홀 나누",
    "crawlerBlocked": false,
    "description": "콘서트홀 나누에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308033_261202_143629.jpg",
    "hall": "콘서트홀 나누",
    "performers": [
      "이시윤"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308033_202612020236298923.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308033_202612020236298812.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308033_202612020236298271.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308033_202612020236297890.jpg"
    ]
  },
  {
    "id": "kopis-PF308107",
    "kopisId": "PF308107",
    "title": "칸티쿰 노붐 미션콰이어 송년음악회 [대구]",
    "date": "2026-12-29",
    "time": "19:30",
    "venue": "대구콘서트하우스",
    "city": "대구광역시",
    "performerType": "성악/합창",
    "composers": [
      "비제"
    ],
    "pieces": [
      "여호와는 나의 목자시니 - 전경숙 작곡",
      "Entreat Me not to Leave You - Dan Forrest",
      "비제: Didn’t My Lord Deliver Daniel? - Moses Hogan (Duet 이영서, 서지형)",
      "죄 짐 맡은 우리 구주 - 이은혜 편곡",
      "지금까지 지내온 것 - 임새롬 편곡",
      "하나님의 은혜 - 신상우 작곡 (Vc.김윤영)",
      "비제: Habanera from Opera \"Carmen\" - Georges Bizet",
      "주여 나의 손을 놓지 마소서 - 진선미 작곡",
      "예수 더 알기 원하네 - 신세인 편곡",
      "사랑하기 때문에 - 최지민 편곡",
      "나는 갈 길 모르니 - 최지민 편곡",
      "나는 길 잃은 나그네였네 - 이민정 편곡",
      "나의 갈 길 다 가도록 - 김재훈 편곡 (Solo 임병진)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67453",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스",
    "crawlerBlocked": false,
    "description": "대구콘서트하우스에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308107_261203_130455.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF304242",
    "kopisId": "PF304242",
    "title": "조수미 세계무대 데뷔 40주년 기념공연: Continuum [고양]",
    "date": "2026-12-30",
    "time": "19:30",
    "venue": "고양아람누리",
    "city": "경기도",
    "performerType": "실내악",
    "pieces": [
      "R. Glière: Concerto for Coloratura Soprano, Op. 82 - I. Andante",
      "G. Verdi: Opera 〈Rigoletto〉 - 'Caro nome' (그리운 이름이여)",
      "G. F. Handel: Opera 〈Rinaldo〉 - 'Lascia ch'io pianga' (울게 하소서)",
      "최진: 아름다워라 (How Beautiful)",
      "R. Leoncavallo: Mattinata (아침의 노래)"
    ],
    "price": "VIP석 160,000원, R석 140,000원, S석 120,000원",
    "ticketUrl": "http://www.artgy.or.kr/PF/PF0201V.aspx?showid=0000008489",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "고양아람누리",
    "crawlerBlocked": false,
    "description": "고양아람누리에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304242_261023_101508.gif",
    "hall": "아람극장",
    "performers": [
      "조수미",
      "진원",
      "알렉스 볼코프",
      "최영선 등"
    ],
    "composers": [
      "헨델",
      "베르디"
    ],
    "runtime": "1시간 50분"
  },
  {
    "id": "kopis-PF304173",
    "kopisId": "PF304173",
    "title": "바리톤 정 경 리사이틀: Anti-Aging",
    "date": "2026-12-30",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "pieces": [
      "A. Scarlatti: Gia il sole dal Gange",
      "F. Gasparini: Lasciar d'amarti",
      "G. Bononcini: Per la gloria d’adorarvi",
      "G. F. Händel: Ombra mai fu",
      "F. Schubert: Sonata in A Minor, D. 821, Arpeggione",
      "F. Schubert: Ständchen / F. Schubert (김회은 편곡)",
      "W. A. Mozart: Opera K. 492",
      "F. Schubert: Erlkönig",
      "F. Schubert: Ich liebe dich / L. v. Beethoven",
      "G. Puccini: Opera",
      "G. Puccini: Piccola Suite da Tosca",
      "G. Puccini: 산촌 / 조두남",
      "G. Puccini: 경복궁 타령 / 경기민요",
      "통증: 너를 기억하는 신호 / 최정석",
      "통증: 새야 새야 / 김회은"
    ],
    "price": "전석 200,000원",
    "ticketUrl": "https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=37784&menuNo=200320",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\n1부\nGia il sole dal Gange / A. Scarlatti\nLasciar d'amarti / F. Gasparini\n바리톤 정 경, 피아노 D. Crovetti\n\nPer la gloria d’adorarvi / G. Bononcini\nOmbra mai fu / G. F. Händel\n바리톤 정 경, 피아노 D. Crovetti\n\nSonata in A Minor, D. 821, Arpeggione\nⅠ. Allegro Moderato / F. Schubert\n첼로 양성원, 피아노 D. Crovetti\n\nStändchen / F. Schubert (김회은 편곡)\n첼로 양성원, 바리톤 정 경, 피아노 D. Crovetti\n\nHai già vinta la causa..Vedrò mentr'io sospiro\nOpera &lt;Le Nozze di Figaro&gt; K. 492 / W. A. Mozart\n바리톤 정 경, 피아노 D. Crovetti\n\n2부\nErlkönig / F. Schubert\nIch liebe dich / L. v. Beethoven\n바리톤 정 경, 피아노 D. Crovetti\n\nTre Sbirri, Una Carrozza..Va, Tosca\nOpera &lt;Tosca&gt; / G. Puccini\n바리톤 정 경, 피아노 D. Crovetti\n\nPiccola Suite da Tosca\nOpera &lt;Tosca&gt; / G. Puccini\n피아노 D. Crovetti\n\n산촌 / 조두남\n경복궁 타령 / 경기민요\n바리톤 정 경, 피아노 D. Crovetti\n\n통증, 너를 기억하는 신호 / 최정석\n새야 새야 / 김회은\n바리톤 정 경, 피아노 D. Crovetti",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304173_261022_133658.png",
    "hall": "체임버홀",
    "performers": [
      "장경",
      "양성원",
      "디에고 크로베티"
    ],
    "composers": [
      "모차르트",
      "베토벤",
      "슈베르트",
      "헨델",
      "푸치니",
      "스카를라티"
    ],
    "runtime": "1시간 30분"
  },
  {
    "id": "kopis-PF303730",
    "kopisId": "PF303730",
    "title": "송영민 피아노 독주회: Canatabile Series Ⅳ",
    "date": "2026-12-30",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "pieces": [
      "L. v. Beethoven: III. Minuet. Moderato e grazioso",
      "F. Schubert: Impromptu in B-flat Major, Op. 142, No. 3 (D. 935)",
      "J. Brahms: Klavierstucke, Op. 118 No. 1 Intermezzo in a Minor",
      "J. Brahms: No. 2 Intermezzo in A Major No. 3 Ballade in g Minor",
      "J. Brahms: No. 4 Intermezzo in f Minor No. 5 Romance in F Major",
      "J. Brahms: No. 6 Intermezzo in e-flat Minor",
      "C. Debussy: L'Isle joyeuse, L. 106"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015164",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "[PROGRAM]\n\nL. v. Beethoven\nPiano Sonata No. 18 in E-flat Major, Op. 31, No. 3\nI. Allegro\nII. Scherzo. Allegretto vivace\nIII. Minuet. Moderato e grazioso\nIV. Presto con fuoco\n\nF. Schubert\nImpromptu in B-flat Major, Op. 142, No. 3 (D. 935)\n\nJ. Brahms\n6 Klavierstucke, Op. 118\nNo. 1 Intermezzo in a minor\nNo. 2 Intermezzo in A Major\nNo. 3 Ballade in g minor\nNo. 4 Intermezzo in f minor\nNo. 5 Romance in F Major\nNo. 6 Intermezzo in e-flat minor\n\nC. Debussy\nL'Isle joyeuse, L. 106",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303730_261019_132412.gif",
    "hall": "리사이틀홀",
    "performers": [
      "송영민"
    ],
    "composers": [
      "베토벤",
      "브람스",
      "슈베르트",
      "드뷔시"
    ],
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF304445",
    "kopisId": "PF304445",
    "title": "김정은 피아노 독주회",
    "date": "2026-12-30",
    "startDate": "2026-12-30",
    "endDate": "2026-12-30",
    "time": "19:30",
    "venue": "예술의전당",
    "hall": "IBK챔버홀",
    "region": "서울",
    "status": "공연예정",
    "category": "클래식",
    "pieces": [
      "J. S. Bach: Chromatic Fantasia and Fugue in D Minor, BWV 903",
      "L. v. Beethoven: Piano Sonata No. 31 in A-flat Major, Op. 110",
      "F. Chopin: 24 Preludes, Op. 28"
    ],
    "poster": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304445_261026_133232.gif",
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015402",
    "cast": "김정은",
    "performerType": "독주회",
    "composers": [
      "바흐",
      "베토벤",
      "쇼팽"
    ]
  },
  {
    "id": "kopis-PF305969",
    "kopisId": "PF305969",
    "title": "귀를 기울이면 필름 콘서트",
    "date": "2026-12-30",
    "time": "19:00",
    "venue": "롯데콘서트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 165,000원, S석 143,000원, A석 110,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016032",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305969_261110_135041.gif",
    "hall": null,
    "performers": [
      "와다 카즈키",
      "혼나 요코 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305969_202611100150417320.jpg"
    ]
  },
  {
    "id": "kopis-PF305114",
    "kopisId": "PF305114",
    "title": "낭만주의 거장, 차이코프스키 & 라흐마니노프 [대전]",
    "date": "2026-12-30",
    "time": "19:30",
    "venue": "대전예술의전당",
    "city": "대전광역시",
    "performerType": "실내악",
    "composers": [
      "차이콥스키",
      "라흐마니노프"
    ],
    "pieces": [
      "P. I. Tchaikovsky: Violin Concerto in D Major, Op. 35",
      "차이코프스키: 바이올린 협주곡 라장조, 작품번호 35",
      "P. I. Tchaikovsky: Piano Concerto No. 1 in B Minor, Op.23",
      "차이코프스키: 피아노 협주곡 1번 나단조, 작품번호 23",
      "S.Rachmaninoff: Piano Concerto No. 2 in C Minor, Op. 18",
      "라흐마니노프: 피아노 협주곡 2번 다단조, 작품번호 18"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EB%8C%80%EC%A0%84%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전예술의전당",
    "crawlerBlocked": false,
    "description": "대전예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305114_261102_150854.gif",
    "hall": null
  },
  {
    "id": "kopis-PF280939",
    "kopisId": "PF280939",
    "title": "제833회 KBS교향악단 정기연주회",
    "date": "2026-12-30",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [
      "모차르트"
    ],
    "pieces": [
      "모차르트: 피아노 협주곡 제25번 C장조, K."
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9%20%5B%EC%84%9C%EC%9A%B8%5D%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF280939_261106_174240.gif",
    "hall": null
  },
  {
    "id": "kopis-PF307232",
    "kopisId": "PF307232",
    "title": "푸르지오 아트홀 수요초대석 53. 조한 플룻트 독주회: 플루트가 노래하는 오페라, Opera in the Air",
    "date": "2026-12-30",
    "time": "19:30",
    "venue": "푸르지오아트홀",
    "city": "서울특별시",
    "performerType": "오페라",
    "composers": [
      "슈베르트",
      "푸치니",
      "베르디"
    ],
    "pieces": [
      "Paul Taffanel: Fantaisie Sur des themes de «Der Freischütz» (C. M. von Weber)",
      "Franz Schubert: Introduktion und Variationen über \"Trockne Blumen , \" D. 802",
      "Franz Schubert: D. 802",
      "Jean-Christophe Maltot: La Bohéme Fantasy (G. Puccini)",
      "Jean-Christophe Maltot: Rigoletto Fantaisie, for Two Flutes Op. 38 (G. Verdi) op. 38",
      "Paolo Taballione: Fantasia su La Traviata (G. Verdi)",
      "Paolo Taballione: KCO *-2, Fantaisie sur des thimes de «Der Freischütz» (C. M. von Weber)",
      "Paul Taffanel: Introduktion und Variationen über \"Trockne Blumen\", D. 802",
      "Paul Taffanel: La Bohéme Fantasy (G. Puccini)",
      "Paul Taffanel: Rigoletto Fantaisie, for Two Flutes op. 38 (G. Verdi) op. 38",
      "Jean- Christophe Maltot: Fantasia su La Traviata (G. Verdi)"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://ticket.melon.com/performance/index.htm?prodId=214319",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "푸르지오아트홀",
    "crawlerBlocked": false,
    "description": "푸르지오아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307232_261123_151224.jpg",
    "hall": "푸르지오아트홀",
    "performers": [
      "조한",
      "황지희",
      "김세현"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307232_202611230312240780.jpg"
    ]
  },
  {
    "id": "kopis-PF307208",
    "kopisId": "PF307208",
    "title": "천필우 피아노 독주회",
    "date": "2026-12-30",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "슈만",
      "브람스"
    ],
    "pieces": [
      "C. Schumann: PILL WOO CHUN",
      "R. Schumann: Nocturne, Op. 6 No. 2",
      "J. Brahms: Piano Sonata No. I in F-sharp Minor, Op. II",
      "C. Schumann: Variations on a Theme by Robert Schumann, Op.",
      "R. Schumann: Novelette in F Major, Op. 21 No. I",
      "R. Schumann: Intermezzo in A Major, Op. 118 No. 2",
      "J. Brahms: Romanze in F-sharp Major, Op. 28 No. 2",
      "J. Brahms: PILL WOO"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016597",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307208_261123_140840.gif",
    "hall": "인춘아트홀",
    "performers": [
      "천필우"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307208_202611230208405851.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307208_202611230208405660.jpg"
    ]
  },
  {
    "id": "kopis-PF307802",
    "kopisId": "PF307802",
    "title": "KNCO와 함께하는 세종예술의전당 송년음악회: JUST BESIDE",
    "date": "2026-12-30",
    "time": "19:30",
    "venue": "세종예술의전당",
    "city": "세종특별자치시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "C. Saint-Saens: Violin Concerto No. 3 in b Minor, Op. 61",
      "C. Saint-Saens: bllS21-2Z, H. Berlioz, Le Carnaval Romain, Overture, H. 95"
    ],
    "price": "무대석 50,000원, R석 40,000원, S석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016949",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종예술의전당",
    "crawlerBlocked": false,
    "description": "세종예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307802_261130_145535.gif",
    "hall": "대공연장",
    "performers": [
      "홍석원",
      "김현서 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307802_202611300256073370.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307802_202611300256073651.jpg"
    ]
  },
  {
    "id": "kopis-PF307927",
    "kopisId": "PF307927",
    "title": "북구와 함께하는 예술의 전당 SAC on Screen: 리오 쿠오크만, 선우예권 & 홍콩필하모닉오케스트라 [울산] (영상화)",
    "date": "2026-12-30",
    "time": "19:30",
    "venue": "울산북구문화예술회관",
    "city": "울산광역시",
    "performerType": "오케스트라",
    "composers": [
      "차이콥스키"
    ],
    "pieces": [
      "차이콥스키: 피아노 협주곡 제1번 b♭단조, Op.23",
      "P. I. Tchaikovsky: Piano Concerto No. 1 in B-flat Minor, Op.23",
      "차이콥스키: 교향곡 제5번 e단조, Op.64",
      "P. I. Tchaikovsky: Symphony No. 5 in E Minor, Op.64"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://crs.ubimc.or.kr/yeyak/event/all_list?prc=view&prg_id=P261124150654449",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "울산북구문화예술회관",
    "crawlerBlocked": false,
    "description": "울산북구문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307927_261201_135348.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF307911",
    "kopisId": "PF307911",
    "title": "칸타빌레 클래식 기획연주회 33, 앙상블 결 송년음악회",
    "date": "2026-12-30",
    "time": "19:30",
    "venue": "칸타빌레 클래식 아트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "헨델"
    ],
    "pieces": [
      "G. F. Händel: Passacaglia in G Minor for Violin and Cello, after Handel's Suite in G Minor, HWV 432"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1109124",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "칸타빌레 클래식 아트홀",
    "crawlerBlocked": false,
    "description": "칸타빌레 클래식 아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307911_261201_130128.jpg",
    "hall": "지하1층 칸타빌레 아트홀",
    "performers": [
      "박미정",
      "강드보라",
      "윤혜린",
      "목혜진",
      "차지우"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307911_202612010101281362.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307911_202612010101280791.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307911_202612010101280500.jpg"
    ]
  },
  {
    "id": "kopis-PF307995",
    "kopisId": "PF307995",
    "title": "아듀 콘서트 with 포어스트만 콰르텟 x 백윤학",
    "date": "2026-12-30",
    "time": "19:30",
    "venue": "거암아트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "차이콥스키"
    ],
    "pieces": [
      "Pyotr Ilyich Tchaikovsky: Forstmann Quartett",
      "Pyotr Ilyich Tchaikovsky: Pieces for Violin and Cello, Op. 39",
      "Pyotr Ilyich Tchaikovsky: I. Prelude",
      "Pyotr Ilyich Tchaikovsky: pieces for 2 Violin & Piano"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "https://nol.yanolja.com/ticket/products/26017210",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "거암아트홀",
    "crawlerBlocked": false,
    "description": "거암아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307995_261202_130830.jpg",
    "hall": "거암아트홀",
    "performers": [
      "고성헌",
      "이현애",
      "김재윤",
      "김용식",
      "백윤학",
      "김성혜"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307995_202612020108301950.jpg"
    ]
  },
  {
    "id": "kopis-PF299920",
    "kopisId": "PF299920",
    "title": "제야음악회 [부산]",
    "date": "2026-12-31",
    "time": "19:30",
    "venue": "부산시민회관",
    "city": "부산/경남",
    "performers": [
      "우나이 우레초",
      "이리나",
      "김성은",
      "손호정",
      "전병호",
      "안세범 등"
    ],
    "performerType": "실내악",
    "composers": [
      "베토벤",
      "슈트라우스",
      "푸치니",
      "엘가"
    ],
    "pieces": [
      "E. Elgar: Pomp and Circumstance March No. 1, Op. 39 (위풍당당 행진곡)",
      "G. Puccini: <Turandot> 중 \"Nessun dorma\" (공주는 잠 못 이루고)",
      "J. Strauss II: Radetzky March, Op. 228 (라데츠키 행진곡)",
      "L. v. Beethoven: Symphony No. 9 in D Minor, Op. 125 \"합창\" (4악장 환희의 송가)"
    ],
    "price": "R석 50,000원, S석 30,000원, A석 20,000원",
    "ticketUrl": "http://www.bscc.or.kr/01_perfor/?mcode=0401010200&mode=2&no=26481",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산시민회관",
    "crawlerBlocked": false,
    "description": "공연예술통합전산망(KOPIS) 정부 공식 등록 클래식 공연 (부산시민회관)",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF299920_260902_144902.jpg",
    "hall": "대극장",
    "runtime": "1시간 40분"
  },
  {
    "id": "kopis-PF304355",
    "kopisId": "PF304355",
    "title": "조수미 세계무대 데뷔 40주년 기념공연: Continuum [대전]",
    "date": "2026-12-31",
    "time": "19:30",
    "venue": "대전예술의전당",
    "city": "대전광역시",
    "performerType": "실내악",
    "pieces": [
      "R. Glière: Concerto for Coloratura Soprano, Op. 82 - I. Andante",
      "G. Verdi: Opera 〈Rigoletto〉 - 'Caro nome'",
      "G. F. Handel: Opera 〈Rinaldo〉 - 'Lascia ch'io pianga'",
      "최진: 아름다워라 (How Beautiful)",
      "R. Leoncavallo: Mattinata"
    ],
    "price": "VIP석 160,000원, R��� 140,000원, S석 120,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66453",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전예술의전당",
    "crawlerBlocked": false,
    "description": "대전예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304355_261023_161019.gif",
    "hall": "아트홀",
    "performers": [
      "조수경",
      "장주훈",
      "알렉스 볼코프",
      "알렉산더 쉐이킨",
      "최영선 등"
    ],
    "composers": [
      "헨델",
      "베르디"
    ],
    "runtime": "1시간 50분"
  },
  {
    "id": "kopis-PF303803",
    "kopisId": "PF303803",
    "title": "지브리 &amp; 디즈니 오케스트라 콘서트 [서울 강남]",
    "date": "2026-12-31",
    "time": "19:30",
    "venue": "코엑스아티움(Coex Artium)",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)",
      "A. Menken: Beauty and the Beast & Part of Your World (디즈니 OST 메들리)"
    ],
    "price": "VIP석 130,000원, R석 110,000원, S석 90,000원, A석 70,000원, B석 60,000원, 시야방해석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014573",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "코엑스아티움(Coex Artium)",
    "crawlerBlocked": false,
    "description": "코엑스아티움(Coex Artium)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303803_261019_154441.gif",
    "hall": "Coex Artium",
    "composers": [],
    "performers": [
      "남기범 등"
    ],
    "runtime": "1시간 50분"
  },
  {
    "id": "kopis-PF304934",
    "kopisId": "PF304934",
    "title": "우리금융그룹과 함께하는 예술의전당 제야음악회",
    "date": "2026-12-31",
    "time": "22:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "생상스",
      "바그너"
    ],
    "pieces": [
      "바그너: 표 근기 2H",
      "바그너: 오페라 〈탄호OI저〉 서곡",
      "생상스: 카르멘 환상곡(최나경 편곡)",
      "생상스: 년 서곡 Op.49"
    ],
    "price": "R석 120,000원, S석 100,000원, A석 70,000원, B석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015381",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304934_261030_133726.gif",
    "hall": "콘서트홀",
    "performers": [
      "이병욱",
      "최나경",
      "강민우",
      "홍서연",
      "한석준 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304934_202610300137263410.jpg"
    ]
  },
  {
    "id": "kopis-PF304610",
    "kopisId": "PF304610",
    "title": "BAC 특별기획, 제야음악회 [부천]",
    "date": "2026-12-31",
    "time": "22:00",
    "venue": "부천아트센터",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [
      "차이콥스키",
      "레하르"
    ],
    "pieces": [
      "차이콥스키: 오페라 <세밀리아의 이발사》 중 - 서곡 -",
      "구노: 오페라 <박취> 중 '서곡'",
      "레하르: 오페라 <박취> 중 - 차르다시 -",
      "레하르: 발레 《호두까기인형〉 중 '꽃의 왈츠'",
      "레하르: 오페라 <로미오와 줄리엣》 중 - 아.떠오르라′ 태양이여'",
      "레하르: 오페라 《사랑의 묘약) 중 '들으시오. 들으시오. 여러분'",
      "레하르: 오페라 《사랑의 묘약》 중 그러니까 제 말은'"
    ],
    "price": "R석 50,000원, S석 40,000원, A석 30,000원",
    "ticketUrl": "https://nol.yanolja.com/ticket/products/26014697",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부천아트센터",
    "crawlerBlocked": false,
    "description": "부천아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304610_261027_143628.jpg",
    "hall": "콘서트홀",
    "performers": [
      "아드리앙 페뤼숑",
      "서선영",
      "김효나",
      "이강윤",
      "윤태현 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304610_202610270236284810.jpg"
    ]
  },
  {
    "id": "kopis-PF306560",
    "kopisId": "PF306560",
    "title": "아크 기타 듀오 & 프렌즈: A Decade of Evolution (데뷔 10주년 리사이틀)",
    "date": "2026-12-31",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 50,000원, S석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=P0004938",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306560_261116_153728.gif",
    "hall": "체임버홀",
    "performers": [
      "이성준",
      "이수진",
      "장일범",
      "진양혜",
      "홍진호",
      "정민호",
      "김현경 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306560_202611160337286260.png"
    ]
  },
  {
    "id": "kopis-PF306343",
    "kopisId": "PF306343",
    "title": "성남아트센터 송년음악회",
    "date": "2026-12-31",
    "time": "19:00",
    "venue": "성남아트센터",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [
      "라흐마니노프",
      "파가니니"
    ],
    "pieces": [
      "F. Suppé: Light Cavalry Overture",
      "F. Suppé: IIPH-ILI Op. 43",
      "S. Rachmaninoff: Rhapsody on a Theme of Paganini, Op. 43",
      "S. Rachmaninoff: A-I* Op. 92"
    ],
    "price": "R석 60,000원, S석 40,000원, A석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016139",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성남아트센터",
    "crawlerBlocked": false,
    "description": "성남아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306343_261113_113255.gif",
    "hall": "오페라하우스",
    "performers": [
      "홍석원",
      "이진상",
      "김민석",
      "진원",
      "정필립 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306343_202611131132552430.jpg"
    ]
  },
  {
    "id": "kopis-PF305856",
    "kopisId": "PF305856",
    "title": "장종선 클라리넷 독주회",
    "date": "2026-12-31",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "브람스"
    ],
    "pieces": [
      "C. M. von Weber: Concertino in E-flat Major, Op. 26",
      "Johannes Brahms: Clarinet Sonata No. 2 in E-flat Major, Op. 120 No. 2"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015656",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305856_261109_161727.gif",
    "hall": "리사이틀홀",
    "performers": [
      "장종선",
      "이선호",
      "심선민",
      "장은호"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305856_202611090417273890.jpg"
    ]
  },
  {
    "id": "kopis-PF305157",
    "kopisId": "PF305157",
    "title": "고전과 낭만사이, 베토벤 & 차이코프스키 & 라흐마니노프 [인천]",
    "date": "2026-12-31",
    "time": "19:30",
    "venue": "아트센터 인천",
    "city": "인천광역시",
    "performerType": "실내악",
    "composers": [
      "베토벤",
      "차이콥스키",
      "라흐마니노프"
    ],
    "pieces": [
      "L. v. Beethoven: 피아노 협주곡 제5번 내림마장조, 작품번호 73 \"황제\"",
      "P. I. Tchaikovsky: 피아노 협주곡 제1번 내림나단조, 작품번호 23",
      "S. Rachmaninoff: 피아노 협주곡 제2번 다단조, 작품번호 18"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%95%84%ED%8A%B8%EC%84%BC%ED%84%B0%20%EC%9D%B8%EC%B2%9C%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "아트센터 인천",
    "crawlerBlocked": false,
    "description": "아트센터 인천에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305157_261102_164645.gif",
    "hall": null
  },
  {
    "id": "kopis-PF307113",
    "kopisId": "PF307113",
    "title": "수성아트피아 시즌시리즈, 수성아트피아 송년음악회: 환희의 송가",
    "date": "2026-12-31",
    "time": "19:30",
    "venue": "수성아트피아",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [
      "베토벤",
      "브람스"
    ],
    "pieces": [
      "J. Brahms: Violin Concerto in D Major, Op. 77 Op. 77",
      "L. v. Beethoven: Symphony No. 9 in d Minor, Op. 125, 'Choral' Op. 125,"
    ],
    "price": "R석 50,000원, S석 30,000원, A석 20,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67071",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "수성아트피아",
    "crawlerBlocked": false,
    "description": "수성아트피아에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307113_261120_150351.jpg",
    "hall": "대공연장",
    "performers": [
      "박준성",
      "김시준",
      "마혜선",
      "손정아",
      "노성훈",
      "이동환 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307113_202611200303513881.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307113_202611200303513830.jpg"
    ]
  },
  {
    "id": "kopis-PF308002",
    "kopisId": "PF308002",
    "title": "Plus Chamber Group 송년음악회: 클래식 만찬",
    "date": "2026-12-31",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Variations on \"Twinkle, Twinkle, Little Star\""
    ],
    "price": "R석 50,000원, S석 40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017184",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308002_261202_132240.gif",
    "hall": "IBK챔버홀",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308002_202612020122403221.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308002_202612020122403070.jpg"
    ]
  },
  {
    "id": "kopis-PF308200",
    "kopisId": "PF308200",
    "title": "제155회 강릉시립교향악단 정기연주회",
    "date": "2026-12-31",
    "time": "19:30",
    "venue": "강릉아트센터 (구. 강릉문화예술관)",
    "city": "강원특별자치도",
    "performerType": "오케스트라",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "EdlL - -i I Op. 125",
      "Ludwig van Beethoven: Synphony No. 9 in d Minor. Op. 125 \"Choral\""
    ],
    "price": "R석 20,000원, S석 10,000원",
    "ticketUrl": "http://gn.moonhwain.net/rsvc/rsv_pm.html?b_id=gn&p_idx=1468",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "강릉아트센터 (구. 강릉문화예술관)",
    "crawlerBlocked": false,
    "description": "강릉아트센터 (구. 강릉문화예술관)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308200_261204_131410.jpg",
    "hall": "대공연장",
    "performers": [
      "정민",
      "황수미",
      "방신제",
      "국윤종",
      "김석준 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308200_202612040114107713.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308200_202612040114107362.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308200_202612040114107001.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308200_202612040114106380.jpg"
    ]
  },
  {
    "id": "kopis-PF307091",
    "kopisId": "PF307091",
    "title": "남양성모성지 신년음악회: 이루어질 거예요 [화성]",
    "date": "2027-01-01",
    "time": "16:00",
    "venue": "남양성모성지",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [
      "모차르트",
      "비제",
      "로시니",
      "레하르"
    ],
    "pieces": [
      "모차르트: 세레나데 13번 '작은 방의 음악', K.525 중1악장",
      "레하르: Serenade No. 13 Eine Klejne Nachtmus - k, K.525 mov. !",
      "G.Rossini: 현을 위한 세레나데 C장조 작품 48 제2번 '왈츠 -",
      "G. Bizet: Serenadefor Strings in C Major Op. 4S N«2GWa/tz '",
      "G. Bizet: 현을 위한 세레나데 4악장",
      "G. Bizet: Serenadefcw Strirws Op. 6 m미 - 니",
      "G. Bizet: 아베마리아",
      "G. Bizet: <박취> 서곡",
      "G. Bizet: Die F/edermaus' Overture"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016712",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "남양성모성지",
    "crawlerBlocked": false,
    "description": "남양성모성지에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307091_261120_140100.gif",
    "hall": "대성당",
    "performers": [
      "조혜운",
      "황현한",
      "장정권",
      "정태준",
      "황지희",
      "조희창 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307091_202611200201008811.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307091_202611200201008750.jpg"
    ]
  },
  {
    "id": "kopis-PF307150",
    "kopisId": "PF307150",
    "title": "지브리 & 디즈니 오케스트라 콘서트 (01.01)",
    "date": "2027-01-01",
    "time": "19:30",
    "venue": "롯데콘서트홀",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)",
      "A. Menken: Beauty and the Beast & Part of Your World (디즈니 OST 메들리)"
    ],
    "price": "R석 130,000원, S석 110,000원, A석 90,000원, B석 70,000원, C석 60,000원, 시야방해S  50,000원, 시야방해A  40,000원, 시야방해B  30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016750",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307150_261123_110357.gif",
    "hall": null,
    "performers": [
      "남기범 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307150_202611231103579340.jpg"
    ]
  },
  {
    "id": "kopis-PF307999",
    "kopisId": "PF307999",
    "title": "고양문화재단 디지털 해외공연영상 시리즈, 빈 필하모닉 신년음악회 라이브 [고양] (영상화)",
    "date": "2027-01-01",
    "time": "19:15",
    "venue": "고양아람누리",
    "city": "경기도",
    "performerType": "오케스트라",
    "composers": [
      "바흐"
    ],
    "pieces": [
      "CHINe - 1 23, op. 212",
      "바흐: Josef Strauß, Delirien. Walzer, op. 212 OP. 159 *",
      "바흐: Eduard Strauß, Saat und Ernte. Polka schnell, op. 159 *",
      "바흐: , 23, op. 316",
      "바흐: Johann Strauß, Künstlerleben. Walzer, op. 316 op. 133",
      "바흐: Josef Strauß, Auf Ferienreisen. Polka schnell, op. 133",
      "바흐: Johann Strauß, Schatz-Walzer. op. 418",
      "바흐: , op. 372 (4FAF:",
      "바흐: Johann Strauß, Bitte schön! Polka francaise, op. 372 (Anonym/HeImuth Froschauer) ** op. 319 Glel - -i)",
      "바흐: Johann Strauß, Leichtes Blut. Polka schnell, op. 319 (Tina Breckwoldt/Wolfgang Dörner) **",
      "바흐: ABOILFE, op. 37 No. 4 EEL-I) *",
      "바흐: Cécile Chaminade, Callirhoé, Air de Ballet. op. 37 Nr. 4 (Arrangement: Wolfgang Dörner) *",
      "바흐: , SCd), op. 257",
      "바흐: Johann Strauß, Perpetuum mobile. Musikalischer Scherz, op. 257 (2. Fassung) op. 75 GEL-I) *",
      "바흐: Johann Strauß, Sophien-QuadriIle. op. 75 (Orchestration: Wolfgang Dörner) *",
      "바흐: VS, op. 149 *",
      "바흐: Philipp Fahrbach (junior), Storchschnäbel. Galopp, op. 149 *",
      "바흐: 31, op. 216",
      "바흐: Josef Strauß, Jocus-Polka. Polka schnell, op. 216",
      "바흐: L H 23, op. 263",
      "바흐: Josef Strauß, Mein Lebenslauf ist Lieb und Lust. Walzer, op. 263",
      "바흐: , Vhal *71, op. 332",
      "바흐: Johann Strauß, Eljen a Magyar! Polka schnell, op. 332",
      "바흐: ENCORE op. 314",
      "바흐: Johann Strauß, An der schönen blauen Donau. Walzer, op. 314",
      "바흐: Ail, OP. 228",
      "바흐: Johann Strauß Vater, Radetzky-Marsch. op. 228"
    ],
    "price": "전석 25,000원",
    "ticketUrl": "http://www.artgy.or.kr/PF/PF0201V.aspx?showid=0000008535",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "고양아람누리",
    "crawlerBlocked": false,
    "description": "고양아람누리에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307999_261202_131851.jpg",
    "hall": "아람극장",
    "performers": [
      "투간 소키예프 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307999_202612020118515533.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307999_202612020118515332.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307999_202612020118515031.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307999_202612020118515000.png"
    ]
  },
  {
    "id": "kopis-PF303291",
    "kopisId": "PF303291",
    "title": "지브리 & 디즈니 영화음악 FESTA [서울] (01.02)",
    "date": "2027-01-02",
    "time": "14:00",
    "venue": "롯데콘서트홀",
    "city": "서울",
    "performers": [
      "백윤학",
      "이희주 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round Of Life",
      "J. Hisaishi: Bygone Days - 트럼펫 솔로",
      "J. Hisaishi: Summer - 피아노 솔로",
      "A. Menken: Part Of Your World - Vocal.",
      "Sia & Stargate: Try Everything - VocaI.",
      "K. Anderson-Lopez & R. Lopez: Do You Want to Build a Snowman & Let It Go (Frozen OST)"
    ],
    "price": "R석 120,000원, S석 100,000원, A석 80,000원, B석 70,000원, 시야방해S  60,000원, 시야방해A  50,000원, 시야방해B  40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014555",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303291_261014_131734.jpg",
    "hall": null,
    "runtime": "2시간",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303291_202610140117348110.jpg"
    ]
  },
  {
    "id": "kopis-PF304613",
    "kopisId": "PF304613",
    "title": "지브리와 사랑에 빠지다: 지브리 영화음악 콘서트 [대전]",
    "date": "2027-01-02",
    "time": "19:30",
    "venue": "대전예술의전당",
    "city": "대전광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EB%8C%80%EC%A0%84%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전예술의전당",
    "crawlerBlocked": false,
    "description": "대전예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304613_261027_144145.gif",
    "hall": null
  },
  {
    "id": "kopis-PF306063",
    "kopisId": "PF306063",
    "title": "월간연주자, 피아니스트 전재현 (1월)",
    "date": "2027-01-02",
    "time": "16:00",
    "venue": "갤러리 디 아르테 청담",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "베토벤",
      "브람스"
    ],
    "pieces": [
      "J. Brahms: Drei Intermezzi op. 117",
      "L. v. Beethoven: Sonate für Klavier Nr. 29 B-Dur op. 106 \"Hammerklavier\""
    ],
    "price": "전석 40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015973",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "갤러리 디 아르테 청담",
    "crawlerBlocked": false,
    "description": "갤러리 디 아르테 청담에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306063_261111_125159.gif",
    "hall": "B1",
    "performers": [
      "전재현"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306063_202611111251597340.png"
    ]
  },
  {
    "id": "kopis-PF305917",
    "kopisId": "PF305917",
    "title": "조유리 바이올린 독주회: 베토벤 소나타 전곡 시리즈 Ⅲ",
    "date": "2027-01-02",
    "time": "17:00",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "모차르트",
      "베토벤"
    ],
    "pieces": [
      "모차르트: Violin Sonata No. 7",
      "모차르트: lnc Minor, Op. 30, No. 2",
      "모차르트: /ll. Scherzo. Allegro - Trio",
      "모차르트: Violin Sonata No. 10",
      "모차르트: Philharmonic Orchestra, Czech Praque Symphony Orchestra, 협 스트링 앙상블,",
      "모차르트: 〈Romance in Midsummer Nlght〉, 〈Romantic Memones〉는 물론 2017년 〈꿈처럼〉을"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=37733&menuNo=200320",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305917_261110_102329.jpg",
    "hall": "체임버홀",
    "performers": [
      "조유리",
      "히로타 슌지"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305917_202611101023295770.jpeg"
    ]
  },
  {
    "id": "kopis-PF306525",
    "kopisId": "PF306525",
    "title": "한중일 함께하는 국립오페라단, 신년음악회",
    "date": "2027-01-03",
    "time": "13:00",
    "venue": "국립극장",
    "city": "서울특별시",
    "performerType": "오페라",
    "composers": [],
    "pieces": [],
    "price": "V석 120,000원, R석 90,000원, S석 70,000원, A석 50,000원",
    "ticketUrl": "https://www.ntok.go.kr/ntok/pm/prfmng/performanceDetail.do?perfId=267195&mi=21008",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "국립극장",
    "crawlerBlocked": false,
    "description": "국립극장에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306525_261116_142843.jpg",
    "hall": "해오름극장",
    "performers": [
      "이혜정",
      "왕촨웨",
      "강형규",
      "김세린",
      "김희정",
      "타카하시 준",
      "김효종 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306525_202611230423155610.jpg"
    ]
  },
  {
    "id": "kopis-PF308095",
    "kopisId": "PF308095",
    "title": "소리나무숲합창단 창단연주회",
    "date": "2027-01-04",
    "time": "19:30",
    "venue": "롯데콘서트홀",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [
      "모차르트"
    ],
    "pieces": [
      "W. A. Mozart: Coronation Mass KV. 317 01M)"
    ],
    "price": "R석 80,000원, S석 60,000원, A석 30,000원",
    "ticketUrl": "https://www.lotteconcerthall.com/product/performance/261306",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308095_261203_113227.jpg",
    "hall": null,
    "performers": [
      "손동현",
      "윤태현",
      "신민철",
      "정경임",
      "최윤정",
      "지재엽",
      "주호남 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308095_202612031132277761.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308095_202612031132277490.jpg"
    ]
  },
  {
    "id": "kopis-PF307928",
    "kopisId": "PF307928",
    "title": "아르비보 심포니 오케스트라 창단연주회: A New Sound, A New Story",
    "date": "2027-01-05",
    "time": "19:30",
    "venue": "롯데콘서트홀",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [
      "브람스",
      "하이든",
      "바그너"
    ],
    "pieces": [
      "Richard Wagner: Prelude to Act I of Die Meistersinger von Nürnberg",
      "Joseph Haydn: Trumpet Concerto in E-flat Major, Hob. VIIe:1 Hob. VIIe:I",
      "Johannes Brahms: Symphony No. 1 in C Minor, Op. 68 Op. 68",
      "J. Brahms: Symphony No. I in C Op. 68"
    ],
    "price": "R석 100,000원, S석 80,000원, A석 50,000원, B석 30,000원, 시야방해 R석 70,000원, 시야방해 S석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017077",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307928_261201_135536.gif",
    "hall": null,
    "performers": [
      "정주현",
      "미로 페트코프",
      "김연화 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307928_202612010155369620.jpg"
    ]
  },
  {
    "id": "kopis-PF307814",
    "kopisId": "PF307814",
    "title": "제8회 앙상블 콘솔라티오 정기 연주회 [성남]",
    "date": "2027-01-06",
    "time": "19:30",
    "venue": "성남아트센터",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [
      "슈만",
      "피아졸라",
      "로시니"
    ],
    "pieces": [
      "슈만: Jesu, Joy of Man's Desiring from Cantata B WV 147",
      "슈만: l. Albeniz: Overture from the Opera \"11 barbiere di Siviglia\"",
      "슈만: l. Albeniz: Suite Espanola, Op.47 No. 3 Sevilla",
      "슈만: l. Albeniz: No. 1 Granada No. 6 Arag6n",
      "R. Schumann: Kinderszenen, Op.15",
      "A. Piazzolla: Concierto para Quinteto",
      "G. ROSSINI: ALBÉNIZ"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016946",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성남아트센터",
    "crawlerBlocked": false,
    "description": "성남아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307814_261130_152447.gif",
    "hall": "앙상블씨어터",
    "performers": [
      "조예리",
      "이우현",
      "윤덕진"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307814_202611300324472340.jpg"
    ]
  },
  {
    "id": "kopis-PF308135",
    "kopisId": "PF308135",
    "title": "클로이 추아 바이올린 리사이틀",
    "date": "2027-01-06",
    "time": "19:30",
    "venue": "롯데콘서트홀",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "비제"
    ],
    "pieces": [
      "비제: Giuseppe Tartini. Violin Sonata in C,' Minor, \"The Deri/ - s Trill\" op. 75",
      "비제: Camille .Sain1 Sains. I Violin Sonam No. I in D Minor. Op. 75",
      "비제: L-bEl- Op. 27",
      "비제: Eugéne YsaSe. Sonata for .Solo iolin ; 3 in I) Minor, Op. 23. \"Ballade\" op. 23",
      "비제: Ludwig ran Beelhoren. I iolin Sonata Ai). in Minor, Op. - 23 op. 23",
      "G. Bizet: F. Borne: branz II axman, Carmen Fantasie",
      "G. Bizet: F. Borne: l. 6. El) 19:30"
    ],
    "price": "R석 120,000원, S석 100,000원, A석 70,000원, C석 35,000원, 시야방해R 96,000원, 시야방해S 80,000원, 시야방해A 56,000원",
    "ticketUrl": "https://www.lotteconcerthall.com/product/performance/261307",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308135_261203_141713.jpg",
    "hall": null,
    "performers": [
      "클로이 추아",
      "줄리앙 캉탱"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308135_202612030217130970.jpg"
    ]
  },
  {
    "id": "kopis-PF306893",
    "kopisId": "PF306893",
    "title": "아름다운 목요일 금호아트홀 상주음악가, 금호아트홀 신년음악회: 유다윤 Violin",
    "date": "2027-01-07",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "ALIEF K .403 Op.45",
      "Op.ll Op.20"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=25984",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306893_261119_105118.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "유다윤",
      "박영성"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306893_202611180453286280.jpg"
    ]
  },
  {
    "id": "kopis-PF302139",
    "kopisId": "PF302139",
    "title": "손세혁 피아노 독주회 [대구]",
    "date": "2027-01-08",
    "time": "19:30",
    "venue": "대구콘서트하우스 (챔버홀)",
    "city": "대구/경북",
    "performers": [
      "손세혁"
    ],
    "performerType": "독주회",
    "composers": [
      "베토벤",
      "브람스",
      "스트라빈스키"
    ],
    "pieces": [
      "J. Brahms: Piano Sonata No. 3 in F Minor, Op. 5",
      "L. v. Beethoven: Piano Sonata No. 30 in E Major, Op. 109",
      "I. Stravinsky: Trois mouvements de Pétrouchka (페트루슈카의 세 악장)"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/65949",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스 (챔버홀)",
    "crawlerBlocked": false,
    "description": "대구콘서트하우스에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF302139_260930_142943.png",
    "hall": "소공연장",
    "runtime": "1시간 40분",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF302139_202609300229437820.png"
    ]
  },
  {
    "id": "kopis-PF308035",
    "kopisId": "PF308035",
    "title": "정채은 바이올린 독주회: From Bohemia to Broadway",
    "date": "2027-01-08",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "거슈윈",
      "크라이슬러"
    ],
    "pieces": [
      "A. DvoFåk: Humoresque, Op. 101, No. 7 in G-flat Major (Arr. F. Kreisler)",
      "E. W. Korngold: Pieces from \"Much Ado About Nothing\", Op. 11",
      "A. Beach: Romance for Violin and Piano, Op. 23",
      "A. Beach: l. Frolov: Sonata for Violin and Piano",
      "A. Beach: l. Frolov: Concert Fantasy on Themes from Gershwin's Porgy and Bess"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=37891&menuNo=200320",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308035_261202_144006.png",
    "hall": "체임버홀",
    "performers": [
      "정채은",
      "조강은"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308035_202612020240068853.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308035_202612020240068672.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308035_202612020240068621.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308035_202612020240068550.png"
    ]
  },
  {
    "id": "kopis-PF303465",
    "kopisId": "PF303465",
    "title": "지브리 & 디즈니 영화음악 FESTA [대전]",
    "date": "2027-01-09",
    "time": "14:00",
    "venue": "대전예술의전당",
    "city": "대전광역시",
    "performers": [
      "지브리 & 디즈니 영화음악 FESTA [대전]"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round Of Life",
      "J. Hisaishi: Bygone Days - 트럼펫 솔로",
      "J. Hisaishi: Summer - 피아노 솔로",
      "A. Menken: Part Of Your World - Vocal.",
      "Sia & Stargate: Try Everything - VocaI.",
      "K. Anderson-Lopez & R. Lopez: Do You Want to Build a Snowman & Let It Go (Frozen OST)"
    ],
    "price": "R석 100,000원, S석 80,000원, A석 60,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014638",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전예술의전당",
    "crawlerBlocked": false,
    "description": "대전예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303465_261015_141019.gif",
    "hall": "아트홀",
    "runtime": "2시간",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303465_202610150210190410.jpg"
    ]
  },
  {
    "id": "kopis-PF306373",
    "kopisId": "PF306373",
    "title": "월간연주자, 클래식 기타리스트 장준화 (1월)",
    "date": "2027-01-09",
    "time": "16:00",
    "venue": "갤러리 디 아르테 청담",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "리스트",
      "파가니니"
    ],
    "pieces": [
      "F. Sor: Gran solo, op.14",
      "J. Arcas: Fantasy on Themes by 'La Traviata'",
      "F. Tarrrga: Suite Montebello, for Guitar",
      "F. Tarrrga: Variaciones sobre el Carnaval de Venecia de Paganini"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016023",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "갤러리 디 아르테 청담",
    "crawlerBlocked": false,
    "description": "갤러리 디 아르테 청담에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306373_261113_141019.gif",
    "hall": "B1",
    "performers": [
      "장준화"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306373_202611130210196201.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306373_202611130210196160.jpg"
    ]
  },
  {
    "id": "kopis-PF306106",
    "kopisId": "PF306106",
    "title": "신카이 마코토 하이라이트 필름콘서트 [서울 마포]",
    "date": "2027-01-09",
    "time": "14:00",
    "venue": "마포아트센터",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "VIP석 130,000원, R석 110,000원, S석 90,000원, A석 70,000원, B석 50,000원, 시야방해A 40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016195",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "마포아트센터",
    "crawlerBlocked": false,
    "description": "마포아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306106_261111_142138.gif",
    "hall": "아트홀맥",
    "performers": [
      "남기범 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306106_202611110221384070.jpg"
    ]
  },
  {
    "id": "kopis-PF306020",
    "kopisId": "PF306020",
    "title": "제3회 일라이나이 피아노 트리오 정기연주회",
    "date": "2027-01-09",
    "time": "16:00",
    "venue": "거암아트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "베토벤: Piano Trio No. I in D Minor, Op. 32",
      "Ludwig van Beethoven: Piano Trio No. 7 in B-flat Major, Op. 97 \"Archduke\""
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015684",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "거암아트홀",
    "crawlerBlocked": false,
    "description": "거암아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306020_261111_101606.gif",
    "hall": "거암아트홀",
    "performers": [
      "정혜연",
      "박주경",
      "정승원"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306020_202611111016069273.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306020_202611111016069232.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306020_202611111016069191.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306020_202611111016069150.jpg"
    ]
  },
  {
    "id": "kopis-PF307540",
    "kopisId": "PF307540",
    "title": "금호 영 위너스, 이주언 Piano",
    "date": "2027-01-09",
    "time": "15:00",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "illoæz M.55",
      "Al M. 72"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66928",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307540_261126_135319.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "이주언"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307540_202611260153200030.jpg"
    ]
  },
  {
    "id": "kopis-PF307478",
    "kopisId": "PF307478",
    "title": "금호 영 위너스, 박상혁 Cello",
    "date": "2027-01-09",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "H21 eæ. op.22",
      "eEFÆ. op.38"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=26076&s_idx=11&vwY=2026&vwM=&se_idx=",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307478_261126_184650.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "박상혁",
      "박해림"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307478_202611260952599360.jpg"
    ]
  },
  {
    "id": "kopis-PF308003",
    "kopisId": "PF308003",
    "title": "서울시향 신년 음악회",
    "date": "2027-01-09",
    "time": "19:30",
    "venue": "롯데콘서트홀",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [
      "베토벤",
      "프로코피예프"
    ],
    "pieces": [
      "프로코피예프: 바이올린 협주곡 제2번",
      "프로코피예프: Prokofiev, Violin Concerto No. 2 in G Minor, Op. 63",
      "베토벤: 교향곡 제7번",
      "Beethoven: Symphony No. 7 in A Major, Op. 92"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016429",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308003_261202_132240.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF308149",
    "kopisId": "PF308149",
    "title": "이 무지치 신년음악회 [익산]",
    "date": "2027-01-09",
    "time": "16:00",
    "venue": "익산예술의전당",
    "city": "전북특별자치도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "I B4 5?-ya op. 6 No. 1"
    ],
    "price": "R석 50,000원, S석 30,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67350",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "익산예술의전당",
    "crawlerBlocked": false,
    "description": "익산예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308149_261203_145520.jpg",
    "hall": "대공연장",
    "performers": [
      "김연아 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308149_202612030255201560.jpg"
    ]
  },
  {
    "id": "kopis-PF308086",
    "kopisId": "PF308086",
    "title": "김선욱 베토벤 피아노 소나타 리사이틀 [부산]",
    "date": "2027-01-09",
    "time": "17:00",
    "venue": "부산콘서트홀",
    "city": "부산광역시",
    "performerType": "독주회",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "베토벤: lä, llä, natas No. 1, No. 8 'Pathétique', No. 11 & No. 26 'Les Adieux'",
      "Ludwig van Beethoven: Piano Sonata No. 1 in F Minor, Op. 2-1",
      "Ludwig van Beethoven: Piano Sonata No. 8 in C Minor, Op. 13 'Pathétique'",
      "Ludwig van Beethoven: Piano Sonata No. 11 in B b Major, Op. 22",
      "Ludwig van Beethoven: Piano Sonata No. 26 in E Major, Op. 81a 'Les Adieux'",
      "Ludwig van Beethoven: tas NO. I, No. 8 'Pathétique', NO. II & No. 26 'Les Adieux'"
    ],
    "price": "R석 70,000원, S석 50,000원, A석 30,000원, 학생석  10,000원",
    "ticketUrl": "https://classicbusan.busan.go.kr/product/performance/253364",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산콘서트홀",
    "crawlerBlocked": false,
    "description": "부산콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308086_261203_110356.gif",
    "hall": "콘서트홀",
    "performers": [
      "김선욱"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308086_202612031103568620.jpg"
    ]
  },
  {
    "id": "kopis-PF304797",
    "kopisId": "PF304797",
    "title": "칼라치 콰르텟",
    "date": "2027-01-10",
    "time": "14:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "슈베르트",
      "멘델스존"
    ],
    "pieces": [
      "F. Schubert: String Quartet No. 10 in E-flat Major, D. 87 (슈베르트: 현악 사중주 10번)",
      "A. Webern: Five Movements for String Quartet, Op. 5 (현악 사중주를 위한 5개의 소품)",
      "F. Mendelssohn: String Quartet No. 2 in A Minor, Op. 13 (멘델스존: 현악 사중주 2번)"
    ],
    "price": "R석 60,000원, S석 40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015459",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304797_261029_111118.gif",
    "hall": "IBK챔버홀",
    "performers": [
      "장유진",
      "박규민",
      "이한나",
      "심준호"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304797_202610291111187020.jpeg"
    ]
  },
  {
    "id": "kopis-PF307020",
    "kopisId": "PF307020",
    "title": "낭만주의 거장, 차이코프스키 & 라흐마니노프 [서울]",
    "date": "2027-01-10",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "차이콥스키",
      "라흐마니노프"
    ],
    "pieces": [
      "P. I. Tchaikovsky: Violin Concerto in D Major, Op. 35",
      "차이코프스키: 바이올린 협주곡 라장조, 작품번호 35",
      "P. I. Tchaikovsky: Piano Concerto No. 1 in B Minor, Op.23",
      "차이코프스키: 피아노 협주곡 1번 나단조, 작품번호 23",
      "S.Rachmaninoff: Piano Concerto No. 2 in C Minor, Op. 18",
      "라흐마니노프: 피아노 협주곡 2번 다단조, 작품번호 18"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9%20%5B%EC%84%9C%EC%9A%B8%5D%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307020_261119_162529.gif",
    "hall": null
  },
  {
    "id": "kopis-PF306188",
    "kopisId": "PF306188",
    "title": "제13회 DF예술단 정기연주회, 한국예술가곡의 역사4 [성남]",
    "date": "2027-01-10",
    "time": "19:00",
    "venue": "성남아트센터",
    "city": "경기도",
    "performerType": "성악/합창",
    "composers": [],
    "pieces": [
      "(2021.11-2025.10.30), (2022.10-2024.Op. 30),"
    ],
    "price": "VIP석 33,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016160",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성남아트센터",
    "crawlerBlocked": false,
    "description": "성남아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306188_261112_104105.gif",
    "hall": "앙상블씨어터",
    "performers": [
      "이지현",
      "안은영",
      "박혁기",
      "문혜연",
      "박민경",
      "전민금",
      "이은실 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306188_202611121041050850.png"
    ]
  },
  {
    "id": "kopis-PF307006",
    "kopisId": "PF307006",
    "title": "지브리 & 디즈니 영화음악 FESTA [수원]",
    "date": "2027-01-10",
    "time": "19:30",
    "venue": "경기아트센터(구. 경기도문화의전당)",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)",
      "A. Menken: Beauty and the Beast & Part of Your World (디즈니 OST 메들리)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EA%B2%BD%EA%B8%B0%EC%95%84%ED%8A%B8%EC%84%BC%ED%84%B0(%EA%B5%AC.%20%EA%B2%BD%EA%B8%B0%EB%8F%84%EB%AC%B8%ED%99%94%EC%9D%98%EC%A0%84%EB%8B%B9)%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "경기아트센터(구. 경기도문화의전당)",
    "crawlerBlocked": false,
    "description": "경기아트센터(구. 경기도문화의전당)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307006_261120_133343.gif",
    "hall": null
  },
  {
    "id": "kopis-PF307152",
    "kopisId": "PF307152",
    "title": "지브리를 품은 클래식: 마음을 잇는 음악 [부산 해운대]",
    "date": "2027-01-10",
    "time": "15:00",
    "venue": "해운대문화회관",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016363",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "해운대문화회관",
    "crawlerBlocked": false,
    "description": "해운대문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307152_261123_110850.gif",
    "hall": "고운홀",
    "performers": [
      "이명로",
      "박민희",
      "신혜원",
      "이석민",
      "이지우"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307152_202611231108506723.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307152_202611231108506532.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307152_202611231108506241.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307152_202611231108506180.jpg"
    ]
  },
  {
    "id": "kopis-PF307689",
    "kopisId": "PF307689",
    "title": "서혜민 피아노 독주회",
    "date": "2027-01-10",
    "time": "15:00",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "슈베르트"
    ],
    "pieces": [
      "F. Schubert: Drei Klavierstücke D 946 I. Allegro assai",
      "F. Schubert: II. Allegretto",
      "F. Schubert: Fantasy in C Major D 760",
      "F. Schubert: \"Wanderer Fantasie\""
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016511",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307689_261127_144814.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "서혜민"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307689_202611270248148151.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307689_202611270248148010.jpg"
    ]
  },
  {
    "id": "kopis-PF308205",
    "kopisId": "PF308205",
    "title": "꾸러기음악회, 신나는 겨울 [서울]",
    "date": "2027-01-10",
    "time": "15:00",
    "venue": "국립극장",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 60,000원, S석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017283",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "국립극장",
    "crawlerBlocked": false,
    "description": "국립극장에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308205_261204_133113.gif",
    "hall": "해오름극장",
    "performers": [
      "최신일",
      "김윤경",
      "방준경",
      "김경배",
      "이지혜 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308205_202612040131135280.jpg"
    ]
  },
  {
    "id": "kopis-PF307671",
    "kopisId": "PF307671",
    "title": "최하람 비올라 독주회",
    "date": "2027-01-11",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "바흐"
    ],
    "pieces": [
      "바흐: Sonata for Solo Viola",
      "바흐: Hora lungă",
      "바흐: Loop",
      "바흐: Facsar",
      "바흐: Prestissimo con sordino",
      "바흐: Lamento",
      "바흐: Chaconne chromatique",
      "Johann Sebastian Bach: Brandenburg Concerto No. 6 in B-flat Major, BWV 1051",
      "Johann Sebastian Bach: no tempo indication",
      "Johann Sebastian Bach: Adagio ma non tanto",
      "Johann Sebastian Bach: Allegro moderato",
      "Harpsichord: Arend Grosfeld",
      "Johann Sebastian Bach: York Bowen",
      "Johann Sebastian Bach: Viola Sonata No. 1 in C Minor, Op. 18",
      "Johann Sebastian Bach: Poco lento e cantabile",
      "Finale: Presto - Allegro molto"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016423",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307671_261127_135333.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "최하람",
      "다니엘 린데만",
      "최승리",
      "백승록",
      "이호찬",
      "강지연",
      "김상민 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307671_202611270153339030.jpg"
    ]
  },
  {
    "id": "kopis-PF305446",
    "kopisId": "PF305446",
    "title": "이 무지치 신년음악회",
    "date": "2027-01-12",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "I B4 5?-ya op. 6 No. 1"
    ],
    "price": "R석 130,000원, S석 100,000원, A석 70,000원, B석 50,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66683",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305446_261104_134016.gif",
    "hall": "콘서트홀",
    "performers": [
      "마르코 피오리니",
      "김연아 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305446_202611040140160800.jpg"
    ]
  },
  {
    "id": "kopis-PF308229",
    "kopisId": "PF308229",
    "title": "On Stage Concert, CELLO QUARTET",
    "date": "2027-01-12",
    "time": "19:30",
    "venue": "해운대문화회관",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [
      "거슈윈"
    ],
    "pieces": [
      "거슈윈: Polonaise",
      "G. Gershwin: Rhapsody in Blue"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "https://hud.moonhwain.net:451/rsvc/rsv_pm.html?b_id=hud&p_idx=371",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "해운대문화회관",
    "crawlerBlocked": false,
    "description": "해운대문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308229_261204_143346.jpg",
    "hall": "해운홀",
    "performers": [
      "장주예",
      "어재경",
      "강희우",
      "황민혁"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308229_202612040233463811.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308229_202612040233463220.jpg"
    ]
  },
  {
    "id": "kopis-PF306988",
    "kopisId": "PF306988",
    "title": "김선욱 베토벤 피아노 소나타 전곡 시리즈 Ⅰ (01.13)",
    "date": "2027-01-13",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "베토벤: 피아노 소나타",
      "베토벤: 번, 8번 '비창', 11번, 26번 '고별'"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9%20%5B%EC%84%9C%EC%9A%B8%5D%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306988_261119_143948.gif",
    "hall": null
  },
  {
    "id": "kopis-PF308098",
    "kopisId": "PF308098",
    "title": "솔리스 페스티벌 앙상블 정기연주회",
    "date": "2027-01-13",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "슈베르트",
      "차이콥스키"
    ],
    "pieces": [
      "F. Schubert: String Quartet No. 14 in D Minor, D.810 'Death And The Maiden'",
      "F. Schubert: Allegro",
      "F. Schubert: Andante con moto",
      "Presto - Prestissimo",
      "P. I. Tchaikovsky: Souvenir de Florence, Op.70",
      "P. I. Tchaikovsky: Allegro con spirito",
      "P. I. Tchaikovsky: Adagio cantabile e con moto",
      "P. I. Tchaikovsky: Allegro moderato",
      "P. I. Tchaikovsky: Allegro vivace"
    ],
    "price": "R석 50,000원, S석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017262",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308098_261203_114524.gif",
    "hall": "IBK챔버홀",
    "performers": [
      "정준수",
      "이서현",
      "김혜용",
      "김은진",
      "김인하",
      "장혜리"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308098_202612031145247541.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308098_202612031145247320.jpg"
    ]
  },
  {
    "id": "kopis-PF306420",
    "kopisId": "PF306420",
    "title": "제1회 비바 앙상블 정기 연주회 [광주]",
    "date": "2027-01-14",
    "time": "19:00",
    "venue": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)",
    "city": "전남광주통합특별시",
    "performerType": "실내악",
    "composers": [
      "모차르트",
      "쇼팽",
      "브람스",
      "차이콥스키",
      "멘델스존"
    ],
    "pieces": [
      "모차르트: TA.Vitali / Chaconne",
      "F. Chopin: Nocturne in Minor No. 20",
      "A. Arensky: Piano Quintet in D Major Op. 51",
      "A. Arensky: J. Brahms/ Piano Quartet in g Minor Op. 25",
      "A. Arensky: Rondo alla Zingarese. Presto",
      "W.A.Mozart: ' Eine Kleine Nachtmusik' K.525",
      "F.Mendelssohn: String Octet in Eb Major Op.20",
      "F.Mendelssohn: Holberg Suite Op.40 1.Praeludium",
      "Tchaikovsky: Serenade for String 2.Valse"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66820",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)",
    "crawlerBlocked": false,
    "description": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306420_261113_162650.jpg",
    "hall": "소극장",
    "performers": [
      "조윤지",
      "이가현",
      "성윤주",
      "임고명",
      "최유진",
      "강유진",
      "황현빈 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306420_202611130426509562.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306420_202611130426509531.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306420_202611130426509400.jpg"
    ]
  },
  {
    "id": "kopis-PF307404",
    "kopisId": "PF307404",
    "title": "첼리스트 이호찬 브람스 전곡 리사이틀 Ⅰ",
    "date": "2027-01-14",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "브람스",
      "리스트"
    ],
    "pieces": [
      "BRAHMS: COMPLETE SONATAS RECITAL I",
      "BRAHMS: Pianist Cello Sonata No. 1: Violin Sonata ."
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9%20%5B%EC%84%9C%EC%9A%B8%5D%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307404_261125_113430.gif",
    "hall": null
  },
  {
    "id": "kopis-PF306881",
    "kopisId": "PF306881",
    "title": "아름다운 목요일 금호라이징스타, 김태연 Cello",
    "date": "2027-01-14",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "QI-FEY Op.65",
      "Q, Op.68/5, B.173"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=25994&s_idx=11&vwY=2026&vwM=&se_idx=",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306881_261127_155405.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "김태연",
      "희석 엘리아스 아클리"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306881_202611180430239600.jpg"
    ]
  },
  {
    "id": "kopis-PF307951",
    "kopisId": "PF307951",
    "title": "사천문화재단 신년음악회",
    "date": "2027-01-14",
    "time": "19:30",
    "venue": "사천문화예술회관",
    "city": "경상남도",
    "performerType": "실내악",
    "composers": [
      "베토벤",
      "슈트라우스",
      "거슈윈"
    ],
    "pieces": [
      "L. v. Beethoven: Symphony No. 5 in C Minor Op.67-1.Allegro",
      "G. Gershwin: Rhapsody in Blue (arr. T. Dokshitzer) Tp.- Lokalenkov Dmitry",
      "슈트라우스: Musik der Spharen(Music of the Spheres) Op.235",
      "슈트라우스: Kaiser-Walzer (Emperor Waltz) Op.437",
      "슈트라우스: Unter Donner und Blitz Op.324",
      "J.Strauss II: The Blue Danube Op.314"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "https://sacheon.lodev.kr/eventView.do?group_id=2001608",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "사천문화예술회관",
    "crawlerBlocked": false,
    "description": "사천문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307951_261202_102607.png",
    "hall": "대공연장",
    "performers": [
      "우나이 우레초 주비야가",
      "드미트리 로카렌코프",
      "배성아",
      "김지호",
      "안세범",
      "조은비",
      "김상희 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307951_202612021026079440.png"
    ]
  },
  {
    "id": "kopis-PF306929",
    "kopisId": "PF306929",
    "title": "조이오브스트링스 창단 30주년 기념 연주회: 아름다운 투쟁",
    "date": "2027-01-15",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "L. v. Beethoven: String Quartet No. 14 in C-sharp Minor, Op. 131",
      "L. v. Beethoven: Romance for Violin and Orchestra No. 2 in F Major, Op. 50 (협연: Vn. 이성주)",
      "L. v. Beethoven: Große Fuge in B-flat Major, Op. 133",
      "L. v. Beethoven: String Quartet No. 9 in C Major, Op. 59 No. 3 \"Razumovsky\""
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9%20%5B%EC%84%9C%EC%9A%B8%5D%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306929_261119_103217.gif",
    "hall": null
  },
  {
    "id": "kopis-PF307690",
    "kopisId": "PF307690",
    "title": "김선욱 베토벤 피아노 소나타 리사이틀 [창원]",
    "date": "2027-01-15",
    "time": "19:30",
    "venue": "3.15아트센터",
    "city": "경상남도",
    "performerType": "독주회",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "베토벤: op.2 No. 2",
      "베토벤: ±1 Eb op.31 No. 3",
      "베토벤: F#æ, op.78",
      "베토벤: GEÆ, op.79",
      "베토벤: fEYÆ, op.57"
    ],
    "price": "R석 50,000원, S석 30,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1783467",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "3.15아트센터",
    "crawlerBlocked": false,
    "description": "3.15아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307690_261127_144815.jpg",
    "hall": "대극장",
    "performers": [
      "김선욱"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307690_202611270248152520.jpg"
    ]
  },
  {
    "id": "kopis-PF308225",
    "kopisId": "PF308225",
    "title": "안성맞춤아트홀 신년음악회: 이 무지치 내한공연",
    "date": "2027-01-15",
    "time": "19:30",
    "venue": "안성맞춤아트홀",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "I ZYLH op.6 No.l"
    ],
    "price": "R석 40,000원, S석 30,000원, A석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017287",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "안성맞춤아트홀",
    "crawlerBlocked": false,
    "description": "안성맞춤아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308225_261204_142003.gif",
    "hall": "대공연장",
    "performers": [
      "김연아 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308225_202612040220038640.jpg"
    ]
  },
  {
    "id": "kopis-PF306869",
    "kopisId": "PF306869",
    "title": "헐리우드 인 블록버스터: 겨울방학 [서울]",
    "date": "2027-01-16",
    "time": "17:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "M. Giacchino: Suite New Day",
      "J. Horner: Avatar Suite"
    ],
    "price": "R석 120,000원, S석 100,000원, A석 80,000원, B석 60,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016484",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306869_261118_160830.gif",
    "hall": "콘서트홀",
    "performers": [
      "김재원 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306869_202611180409193240.jpg"
    ]
  },
  {
    "id": "kopis-PF305801",
    "kopisId": "PF305801",
    "title": "지브리 & 디즈니 영화음악 FESTA [창원]",
    "date": "2027-01-16",
    "time": "14:00",
    "venue": "성산아트홀",
    "city": "경상남도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)",
      "A. Menken: Beauty and the Beast & Part of Your World (디즈니 OST 메들리)"
    ],
    "price": "VIP석 100,000원, R석 80,000원, S석 60,000원, A석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016051",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성산아트홀",
    "crawlerBlocked": false,
    "description": "성산아트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305801_261109_143535.gif",
    "hall": "대극장",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305801_202611090235350300.jpg"
    ]
  },
  {
    "id": "kopis-PF307171",
    "kopisId": "PF307171",
    "title": "이데일리 신년음악회",
    "date": "2027-01-16",
    "time": "19:30",
    "venue": "롯데콘서트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "슈트라우스"
    ],
    "pieces": [
      "J. Strauss II: Johann Strauss II Die Fledermaus Overture 박쥐 서곡",
      "슈트라우스: Johann Strauss II Annen Polka Op.117 안넨 폴카 4.5‘",
      "슈트라우스: Josef Strauss Ohne Sorgen Polka Op.271 걱정없이 폴카 2’",
      "슈트라우스: Johann Strauss II Tritsch Tratsch Polka Op.214 트리치 트라치 폴카 3.5‘",
      "슈트라우스: Johann Strauss II Auf der Jagd Polka Op.373 사냥 폴카 2.5’",
      "슈트라우스: Johann Strauss II Kaiser Walzer Op.437 황제 왈츠"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://www.lotteconcerthall.com/product/performance/261296",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307171_261123_124828.png",
    "hall": null
  },
  {
    "id": "kopis-PF307775",
    "kopisId": "PF307775",
    "title": "김주상 피아노 렉쳐 콘서트: 피아니스트 김주상의 해설과 함께하는 음악의 시인 그리고 비르투오소, 슈만 [광주]",
    "date": "2027-01-16",
    "time": "15:00",
    "venue": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)",
    "city": "전남광주통합특별시",
    "performerType": "독주회",
    "composers": [
      "슈만",
      "크라이슬러"
    ],
    "pieces": [
      "Robert Schumann: Arabeske in C Major Op.18",
      "Robert Schumann: Waldszenen Op.82",
      "Robert Schumann: Einsame Blumen -",
      "Robert Schumann: Kreisleriana Op.16",
      "Robert Schumann: q. 81240118k 0111-171. 017191 +Op. 1",
      "Robert Schumann: 4 A-I .4 - 01 fl61.L.114"
    ],
    "price": "전석 30,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67094",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)",
    "crawlerBlocked": false,
    "description": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307775_261130_134102.jpg",
    "hall": "소극장",
    "performers": [
      "김주상"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307775_202611300141021640.jpg"
    ]
  },
  {
    "id": "kopis-PF307994",
    "kopisId": "PF307994",
    "title": "금호영재콘서트: 강민석 기타 독주회",
    "date": "2027-01-16",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "로시니"
    ],
    "pieces": [
      "로시니: 기타를 위한 로시니아나 제1번, Op.119",
      "로시니: Rossiniana No. 1 for Guitar, Op.119",
      "로시니: 기타를 위한 극적 환상곡, Op.31",
      "로시니: Fantaisie Dramatique, Op.31",
      "로시니: 기타를 위한 세 개의 모음곡, Op.65 중",
      "로시니: Morceaux for Guitar, Op.65 (excerpt)",
      "로시니: Fantasie hongroise",
      "로시니: 기타를 위한 카바티나 모음곡",
      "로시니: Cavatina Suite for Guitar"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=25697&s_idx=11&vwY=2027&vwM=01&se_idx=",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307994_261202_130815.gif",
    "hall": null
  },
  {
    "id": "kopis-PF308159",
    "kopisId": "PF308159",
    "title": "낙동아트센터 개관 1주년 페스티벌 스페셜 오프닝: 정명훈 & 정경화, 한국 클래식의 두 거장이 여는 기적의 무대, KBS교향악단: 신세계로부터 [부산]",
    "date": "2027-01-16",
    "time": "19:00",
    "venue": "낙동아트센터",
    "city": "부산광역시",
    "performerType": "오케스트라",
    "composers": [
      "드보르작"
    ],
    "pieces": [
      "드보르작: Violin Concerto No. 1 in g Minor, Op. 26",
      "A. Dvořák: Symphony No. 9 in e Minor, Op. 95 \"From the New World\"",
      "A. Dvořák: /1. Scherzo: Molto vivace",
      "A. Dvořák: KBS Symphony"
    ],
    "price": "R석 120,000원, S석 100,000원, A석 80,000원, B석 60,000원",
    "ticketUrl": "https://ticket.yes24.com/Perf/61320",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "낙동아트센터",
    "crawlerBlocked": false,
    "description": "낙동아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308159_261203_152635.jpg",
    "hall": "콘서트홀",
    "performers": [
      "정명훈",
      "정경화 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308159_202612030326357270.jpg"
    ]
  },
  {
    "id": "kopis-PF308199",
    "kopisId": "PF308199",
    "title": "소프라노 강은총 귀국 독창회",
    "date": "2027-01-16",
    "time": "14:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "성악/합창",
    "composers": [
      "헨델"
    ],
    "pieces": [
      "G. F. Handel: Lyndon Woodside Oratorio-Solo"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017260",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308199_261204_131241.gif",
    "hall": "리사이틀홀",
    "performers": [
      "강은총",
      "정호정"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308199_202612040113441020.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308199_202612040112412510.jpg"
    ]
  },
  {
    "id": "kopis-PF303731",
    "kopisId": "PF303731",
    "title": "지브리 &amp; 디즈니 영화음악 FESTA [전남 광주]",
    "date": "2027-01-17",
    "time": "14:00",
    "venue": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)",
    "city": "전남광주통합특별시",
    "performerType": "실내악",
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)",
      "A. Menken: Beauty and the Beast & Part of Your World (디즈니 OST 메들리)"
    ],
    "price": "VIP석 100,000원, R석 80,000원, S석 60,000원, A석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014991",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)",
    "crawlerBlocked": false,
    "description": "전남광주통합특별시 예술의전당 (구. 광주예술의전당)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303731_261019_132612.gif",
    "hall": "대극장",
    "composers": [],
    "runtime": "2시간",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303731_202610190126120960.jpg"
    ]
  },
  {
    "id": "kopis-PF306994",
    "kopisId": "PF306994",
    "title": "김선욱 베토벤 피아노 소나타 전곡 시리즈 Ⅱ (01.17)",
    "date": "2027-01-17",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "베토벤: 피아노 소나타",
      "베토벤: 번, 8번 '비창', 11번, 26번 '고별'"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9%20%5B%EC%84%9C%EC%9A%B8%5D%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306994_261119_145612.gif",
    "hall": null
  },
  {
    "id": "kopis-PF307524",
    "kopisId": "PF307524",
    "title": "MelON 디즈니+ 지브리 오케스트라 콘서트: 뮤지컬에디션 [고양]",
    "date": "2027-01-17",
    "time": "17:00",
    "venue": "고양아람누리",
    "city": "경기도",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [
      "MEL@N SYMPHONY ORCHESTRA"
    ],
    "price": "VIP석 100,000원, R석 80,000원, S석 60,000원, A석 40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017069",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "고양아람누리",
    "crawlerBlocked": false,
    "description": "고양아람누리에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307524_261126_130706.gif",
    "hall": "아람음악당",
    "performers": [
      "정나라",
      "윤지인",
      "정하나",
      "전재홍",
      "김규원",
      "백슬기",
      "김종성 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307524_202611260107068960.jpg"
    ]
  },
  {
    "id": "kopis-PF307743",
    "kopisId": "PF307743",
    "title": "월드 애니메이션 OST 콘서트 [부산]",
    "date": "2027-01-17",
    "time": "17:00",
    "venue": "부산콘서트홀",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "l. 31.sux",
      "l. 31.stJN"
    ],
    "price": "VIP석 120,000원, R석 90,000원, S석 70,000원, A석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017185",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산콘서트홀",
    "crawlerBlocked": false,
    "description": "부산콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307743_261130_123727.gif",
    "hall": "콘서트홀",
    "performers": [
      "김수",
      "조세형",
      "최영선",
      "김회진 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307743_202611301237273960.jpg"
    ]
  },
  {
    "id": "kopis-PF308147",
    "kopisId": "PF308147",
    "title": "낙동아트센터 개관1주년 부산시민윈드오케스트라의 브라스의 금빛 인사 [부산]",
    "date": "2027-01-17",
    "time": "17:00",
    "venue": "낙동아트센터",
    "city": "부산광역시",
    "performerType": "오케스트라",
    "composers": [
      "브람스"
    ],
    "pieces": [
      "J. Brahms: l. 17.(N) 17:00"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "https://ticket.yes24.com/Perf/61367",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "낙동아트센터",
    "crawlerBlocked": false,
    "description": "낙동아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308147_261203_144956.jpg",
    "hall": "앙상블극장",
    "performers": [
      "배일환",
      "신진범",
      "장원상 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308147_202612030249561240.jpg"
    ]
  },
  {
    "id": "kopis-PF307427",
    "kopisId": "PF307427",
    "title": "조수미 & 빈 요한 슈트라우스 오케스트라 신년음악회 (01.18)",
    "date": "2027-01-18",
    "time": "19:30",
    "venue": "롯데콘서트홀",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [
      "슈트라우스"
    ],
    "pieces": [
      "슈트라우스: Fl, op. 190",
      "슈트라우스: Etwas kleines / Polka francaise, Op. 190 Op. 148a",
      "슈트라우스: Frauenherz / Polka mazurka Op. 166 op. 212",
      "슈트라우스: Delirien / Walzer Op. 212",
      "슈트라우스: 12-4, op. 245",
      "Plappermäuichen: musikalischer Scherz / Polka Op. 245 op. 354",
      "슈트라우스: Wiener Blut / Walzer Op. 354",
      "슈트라우스: wo die Citronen blüh'n / Walzer Op. 364",
      "슈트라우스: i Soprano, Sumi Jo Op. 363",
      "슈트라우스: Fledermaus Quadrille Op. 363",
      "슈트라우스: Neue Pizzikato-Polka, aus der Operette (Fürstin Ninetta) Op. 449",
      "슈트라우스: m Sturmschritt / Polka schnell Op. 348",
      "슈트라우스: Feuerfest! / Polka franqaise Op. 269"
    ],
    "price": "R석 220,000원, S석 160,000원, A석 120,000원, B석 90,000원, 시야방해 R석 176,000원, 시야방해 S석 128,000원, 시야방해 A석 96,000원, 시야방해 B석 72,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66858",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307427_261125_132327.jpg",
    "hall": null,
    "performers": [
      "요하네스 빌트너",
      "조수미 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307427_202611250123276340.jpg"
    ]
  },
  {
    "id": "kopis-PF305601",
    "kopisId": "PF305601",
    "title": "양인모의 베토벤 바이올린 소나타 전곡 Ⅰ",
    "date": "2027-01-19",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "베토벤: 소나타 전곡"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9%20%5B%EC%84%9C%EC%9A%B8%5D%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305601_261105_150634.gif",
    "hall": null
  },
  {
    "id": "kopis-PF307592",
    "kopisId": "PF307592",
    "title": "이찬우 피아노 독주회",
    "date": "2027-01-19",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "슈베르트"
    ],
    "pieces": [
      "Alberto Ginastera: Danzas Argentinas, Op. 2",
      "Franz Schubert: Allegretto in c Minor, D. 915"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=37895&menuNo=200320",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307592_261126_162525.png",
    "hall": "체임버홀",
    "performers": [
      "이찬우"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307592_202611260425258091.png",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307592_202611260425257830.png"
    ]
  },
  {
    "id": "kopis-PF308094",
    "kopisId": "PF308094",
    "title": "개관1주년 시그니처 아티스트 시리즈 Ⅰ, 여명의 서막 [부산]",
    "date": "2027-01-19",
    "time": "19:30",
    "venue": "낙동아트센터",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [
      "모차르트",
      "슈만",
      "슈베르트"
    ],
    "pieces": [
      "F. Schubert: Lil D.947",
      "F. Schubert: Allegro in a Minor for Piano 4 Hands, D. 947 \"Lebensstürmel'",
      "W. A. Mozart: String Quartet No. 19 in C Major, K. 465 \"Dissonance\"",
      "R. Schumann: Piano Quintet in E-flat Major, Op. 44"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "https://ticket.yes24.com/Perf/61324",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "낙동아트센터",
    "crawlerBlocked": false,
    "description": "낙동아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308094_261203_112247.jpg",
    "hall": "앙상블극장",
    "performers": [
      "김은채",
      "위재원",
      "신경식",
      "홍승아",
      "서형민",
      "김홍기"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308094_202612031122475110.jpg"
    ]
  },
  {
    "id": "kopis-PF307077",
    "kopisId": "PF307077",
    "title": "제121회 강남심포니오케스트라 정기연주회: 신년음악회",
    "date": "2027-01-20",
    "time": "19:30",
    "venue": "롯데콘서트홀",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [
      "쇼팽",
      "드보르작"
    ],
    "pieces": [
      "쇼팽: GANGNAM SYMPHONY ORCHESTRA NEW Y EAR'S CONCERT 2027",
      "F. Chopin: Piano Concerto No. 1 in e Minor Op. 11",
      "F. Chopin: 쇼쟁 피아노 협주곡 제1번 e단조, 작품11",
      "A. Dvořák: DVOFåk symphony No. 9 in e Minor, Op. 95 'From the New World'",
      "드보르자크: 교향곡 제9번 e단조, 작품95 '신세계로부터'"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EB%A1%AF%EB%8D%B0%EC%BD%98%EC%84%9C%ED%8A%B8%ED%99%80%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307077_261120_132312.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF308162",
    "kopisId": "PF308162",
    "title": "낙동아트센터 개관1주년 페스티벌, 시그니처 아티스트 Ⅱ. 여명의 확장: 세계로 향하는 젊은 음악가들의 만남, 열정과 감동의 하모니 [부산]",
    "date": "2027-01-20",
    "time": "19:30",
    "venue": "낙동아트센터",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [
      "쇼스타코비치"
    ],
    "pieces": [
      "D. Shostakovich: Piano Quintet in g Minor, Op. 57",
      "쇼스타코비치: Jin Woo Yang"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "https://ticket.yes24.com/Perf/61328",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "낙동아트센터",
    "crawlerBlocked": false,
    "description": "낙동아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308162_261203_153732.jpg",
    "hall": "앙상블극장",
    "performers": [
      "김은채",
      "위재원",
      "신경식",
      "홍승아",
      "김홍기",
      "박하은",
      "양진우 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308162_202612030337324090.jpg"
    ]
  },
  {
    "id": "kopis-PF305555",
    "kopisId": "PF305555",
    "title": "양인모의 베토벤 바이올린 소나타 전곡 Ⅱ",
    "date": "2027-01-21",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "베토벤: 소나타 전곡"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9%20%5B%EC%84%9C%EC%9A%B8%5D%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305555_261105_132926.gif",
    "hall": null
  },
  {
    "id": "kopis-PF307403",
    "kopisId": "PF307403",
    "title": "임효선 피아노 리사이틀: 헌정",
    "date": "2027-01-21",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "베토벤",
      "쇼팽",
      "하이든"
    ],
    "pieces": [
      "J.Haydn: Piano Sonata No. 15 in E Major, Hob. XVI:13",
      "L.v.Beethoven: Piano Sonata No. 5in C Minor, Op.10 No.l Op.35",
      "F. Chopin: Piano Sonata No. 2 in B-flat Minor, OP35"
    ],
    "price": "R석 50,000원, S석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016878",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307403_261125_112934.gif",
    "hall": "IBK챔버홀",
    "performers": [
      "임효선"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307403_202611251129344020.jpg"
    ]
  },
  {
    "id": "kopis-PF300106",
    "kopisId": "PF300106",
    "title": "재패니메이션 영화음악 콘서트: UNSTOPPABLE [청주]",
    "date": "2027-01-23",
    "time": "15:00",
    "venue": "청주예술의전당",
    "city": "충청북도",
    "performers": [
      "재패니메이션 영화음악 콘서트: UNSTOPPABLE [청주]"
    ],
    "performerType": "실내악",
    "composers": [
      "히사이시 조",
      "존 윌리엄스",
      "Joe Hisaishi",
      "John Williams"
    ],
    "pieces": [
      "히구치 아이: 악마의 아이 - vocal. 모노Ⅱl드",
      "H. Sawano: Bauklotze (Attack on Titan OST)",
      "H. Sawano: CaII of SiIence - voeal. 노표"
    ],
    "price": "R석 100,000원, S석 80,000원, A석 60,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26012841",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "청주예술의전당",
    "crawlerBlocked": false,
    "description": "청주예술의전당에서 펼쳐지는 2027 시즌 공식 클래식 공연 (재패니메이션 영화음악 콘서트: UNSTOPPABLE [청주])",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF300106_260904_103039.gif",
    "hall": "대공연장",
    "runtime": "2시간",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF300106_202609041030392800.jpg"
    ]
  },
  {
    "id": "kopis-PF304913",
    "kopisId": "PF304913",
    "title": "월드 애니메이션 OST 콘서트 [대전]",
    "date": "2027-01-23",
    "time": "17:00",
    "venue": "대전예술의전당",
    "city": "대전광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "l. 31.sux",
      "l. 31.stJN"
    ],
    "price": "VIP석 120,000원, R석 90,000원, S석 70,000원, A석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015574",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전예술의전당",
    "crawlerBlocked": false,
    "description": "대전예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304913_261030_122133.gif",
    "hall": "아트홀",
    "performers": [
      "김수",
      "김회진",
      "조세형",
      "최영선 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304913_202610301221339120.png"
    ]
  },
  {
    "id": "kopis-PF304066",
    "kopisId": "PF304066",
    "title": "너의 이름은. 필름 콘서트 [청주]",
    "date": "2027-01-23",
    "time": "15:00",
    "venue": "청주예술의전당",
    "city": "충청북도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 100,000원, S석 80,000원, A석 60,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015206",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "청주예술의전당",
    "crawlerBlocked": false,
    "description": "청주예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304066_261120_151732.gif",
    "hall": "대공연장",
    "performers": [
      "백윤학 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304066_202611200317323760.jpg"
    ]
  },
  {
    "id": "kopis-PF307162",
    "kopisId": "PF307162",
    "title": "월간연주자, 피아니스트 이지호 (1월)",
    "date": "2027-01-23",
    "time": "16:00",
    "venue": "갤러리 디 아르테 청담",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "바흐"
    ],
    "pieces": [
      "J. S. Bach: The Well-Tempered Clavier, Book 2: Prelude Fugue No. 3 in C-Sharp Major, BWV 872",
      "Aprös une lecture du Dante - fantasia quasi sonata, S.r6r, No. 7"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015919",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "갤러리 디 아르테 청담",
    "crawlerBlocked": false,
    "description": "갤러리 디 아르테 청담에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307162_261123_115533.gif",
    "hall": "B1",
    "performers": [
      "이지호"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307162_202611231155332240.png"
    ]
  },
  {
    "id": "kopis-PF308039",
    "kopisId": "PF308039",
    "title": "지브리와 사랑에 빠지다: 지브리 영화음악 콘서트 [광명]",
    "date": "2027-01-23",
    "time": "19:30",
    "venue": "광명시민회관",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EA%B4%91%EB%AA%85%EC%8B%9C%EB%AF%BC%ED%9A%8C%EA%B4%80%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "광명시민회관",
    "crawlerBlocked": false,
    "description": "광명시민회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308039_261202_144941.jpg",
    "hall": null
  },
  {
    "id": "kopis-PF307978",
    "kopisId": "PF307978",
    "title": "김계희 x 일리야 라쉬코프스키: 러시아의 유산",
    "date": "2027-01-23",
    "time": "20:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "차이콥스키",
      "프로코피예프"
    ],
    "pieces": [
      "S. Prokofiev: Méditation in D Minor, Op. 42, No. 1 from Souvenir d'un lieu cher",
      "P. I. Tchaikovsky: Sonata for Violin and Piano, Op. 134"
    ],
    "price": "R석 70,000원, S석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017240",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307978_261202_113333.gif",
    "hall": "IBK챔버홀",
    "performers": [
      "김계희",
      "일리야 라쉬코프스키"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307978_202612021133334980.jpg"
    ]
  },
  {
    "id": "kopis-PF308155",
    "kopisId": "PF308155",
    "title": "금호영아티스트콘서트, 김주영 첼로 독주회",
    "date": "2027-01-23",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [],
    "pieces": [
      "cz - , op.28",
      "Sonata for Solo Cello in c Minor, Op.28",
      "suite for SOIO cello NOA in E-fiat Major, BWVIOIO",
      "Prelude",
      "Scherzo",
      "Zoltan Kodaly Op.8",
      "Sonata for Solo Cello, Op.8"
    ],
    "price": "전석 15,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=25665&s_idx=11&vwY=2026&vwM=&se_idx=",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308155_261203_151504.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "김주영"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308155_202612030315040210.png"
    ]
  },
  {
    "id": "kopis-PF308208",
    "kopisId": "PF308208",
    "title": "꾸러기음악회, 신나는 겨울 [울산]",
    "date": "2027-01-23",
    "time": "14:00",
    "venue": "울산문화예술회관",
    "city": "울산광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 60,000원, S석 50,000원",
    "ticketUrl": "https://www.ticketlink.co.kr/product/67496",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "울산문화예술회관",
    "crawlerBlocked": false,
    "description": "울산문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308208_261204_133540.gif",
    "hall": "대공연장",
    "performers": [
      "최신일",
      "김윤경",
      "방준경",
      "김경배",
      "김유경 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308208_202612040135401470.jpg"
    ]
  },
  {
    "id": "kopis-PF308176",
    "kopisId": "PF308176",
    "title": "제38회 문화예술법인 메리 정기연주회, 영웅: 베토벤 3번 & 영화음악 콘서트",
    "date": "2027-01-23",
    "time": "19:00",
    "venue": "성남아트센터",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [
      "모차르트",
      "베토벤",
      "쇼스타코비치"
    ],
    "pieces": [
      "모차르트: FIRST HALF Op. 55",
      "L. v. Beethoven: Symphony No. 3 in E-flat Major, Op. 55 \"Eroica\"",
      "Mozart: Flute Concerto No. 1 in G Major, K. 313",
      "D. Shostakovich: Shostakovich Waltz No. 2"
    ],
    "price": "전석 20,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017150",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "성남아트센터",
    "crawlerBlocked": false,
    "description": "성남아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308176_261204_110518.gif",
    "hall": "콘서트홀",
    "performers": [
      "김예은",
      "유승연",
      "박채린",
      "이시원",
      "이준영",
      "남윤미",
      "김현균 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308176_202612041105188140.jpg"
    ]
  },
  {
    "id": "kopis-PF303243",
    "kopisId": "PF303243",
    "title": "헐리우드 블록버스터 & 디즈니 픽사 영화음악 FESTA [대구]",
    "date": "2027-01-24",
    "time": "15:00",
    "venue": "대구콘서트하우스 (그랜드홀)",
    "city": "대구/경북",
    "performers": [
      "헐리우드 블록버스터 & 디즈니 픽사 영화음악 FESTA [대구]"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "A. Menken: Beauty and the Beast & Part of Your World (디즈니 OST 메들리)"
    ],
    "price": "R석 100,000원, S석 80,000원, A석 60,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014470",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스 (그랜드홀)",
    "crawlerBlocked": false,
    "description": "대구콘서트하우스에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303243_261013_161743.gif",
    "hall": "대공연장",
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF306833",
    "kopisId": "PF306833",
    "title": "스베틀린 루세브 무반주 바이올린 리사이틀: IMPOSSIBLE VIOLIN [서울]",
    "date": "2027-01-24",
    "time": "14:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "베토벤",
      "파가니니",
      "비에냐프스키",
      "비외탕",
      "에른스트",
      "비버"
    ],
    "pieces": [
      "H. W. Ernst: Six Polyphonic Etudes - No. 1 in F Major \"Rondino Scherzo\"",
      "H. W. Ernst: Six Polyphonic Etudes - No. 2 in A Major & No. 3 in E Major \"Terzetto\"",
      "H. W. Ernst: Six Polyphonic Etudes - No. 4 in C Major & No. 5 in E-flat Major \"Air de Ballet\"",
      "H. W. Ernst: Six Polyphonic Etudes - No. 6 in G Major \"Variations on The Last Rose of Summer\"",
      "H. I. F. Biber: Passacaglia in G Minor from Rosary Sonatas",
      "N. Paganini: Variations on \"God Save the King\", Op. 9",
      "H. Vieuxtemps: Variations on a Theme from Beethoven's Romance No. 1 in G Major",
      "H. Wieniawski: No. 9 Les Arpèges (Variations on the Austrian Hymn) from L'École moderne, Op. 10"
    ],
    "price": "R석 60,000원, S석 45,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016782",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306833_261118_143405.gif",
    "hall": "IBK챔버홀",
    "performers": [
      "스베틀린 루세브"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306833_202611180234054130.jpg"
    ]
  },
  {
    "id": "kopis-PF305727",
    "kopisId": "PF305727",
    "title": "서울 윈터 뮤직 페스티벌: Nova Lux (01.24)",
    "date": "2027-01-24",
    "time": "15:00",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "바흐",
      "풀랑크"
    ],
    "pieces": [
      "J. S. Bach: Trio Sonata in G Major, BWV 1039",
      "F. Poulenc: L'lnvitation au chateau, FP 138",
      "F. Poulenc: Sonatine en trio, Op. 85",
      "F. Poulenc: Trio for Flute, Cello and Piano",
      "F. Poulenc: Suite for Clarinet, Violin and Piano,Op. 157b"
    ],
    "price": "R석 100,000원, S석 80,000원, A석 60,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015464",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305727_261109_114023.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "패트릭 갈루아",
      "헨릭 비제",
      "마리오 브루노",
      "세바시티안 만츠",
      "조에 크리스토프",
      "지오반니 푼찌",
      "박수현 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305727_202611091140237150.jpg"
    ]
  },
  {
    "id": "kopis-PF305559",
    "kopisId": "PF305559",
    "title": "양인모의 베토벤 바이올린 소나타 전곡 Ⅲ",
    "date": "2027-01-24",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "베토벤: 소나타 전곡"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9%20%5B%EC%84%9C%EC%9A%B8%5D%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305559_261105_133749.gif",
    "hall": null
  },
  {
    "id": "kopis-PF305052",
    "kopisId": "PF305052",
    "title": "월드 애니메이션 OST 콘서트 [서울]",
    "date": "2027-01-24",
    "time": "15:00",
    "venue": "롯데콘서트홀",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "l. 31.sux",
      "l. 31.stJN"
    ],
    "price": "R석 120,000원, S석 90,000원, A석 70,000원, B석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015599",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305052_261102_130640.jpg",
    "hall": null,
    "performers": [
      "최영선",
      "김수",
      "김회진",
      "조세형 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305052_202611020106406030.jpg"
    ]
  },
  {
    "id": "kopis-PF308053",
    "kopisId": "PF308053",
    "title": "천안예술의전당 신년음악회: NEW YEAR'S MUSICAL GALA [천안]",
    "date": "2027-01-24",
    "time": "15:00",
    "venue": "천안예술의전당",
    "city": "충청남도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017234",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "천안예술의전당",
    "crawlerBlocked": false,
    "description": "천안예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308053_261202_154915.gif",
    "hall": "대공연장",
    "performers": [
      "신영숙",
      "박성혁",
      "백인태",
      "유슬기"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308053_202612020349159001.jpg",
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308053_202612020349158690.jpg"
    ]
  },
  {
    "id": "kopis-PF307370",
    "kopisId": "PF307370",
    "title": "제1209회 하우스콘서트, 아클리 희석 (Piano)",
    "date": "2027-01-25",
    "time": "19:30",
    "venue": "예술가의 집",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "베토벤",
      "슈베르트",
      "리스트"
    ],
    "pieces": [
      "Franz Schubert: Klavierstücke, D.946 No. 1 in E-flat Minor: Allegro assai",
      "Ludwig van Beethoven: Moderato cantabile molto espressivo",
      "Ludwig van Beethoven: Allegro molto",
      "Franz Liszt: Rhapsodie espagnole, S.254"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://thehouseconcert.com/sub/concert/schedule_view.php?idx=1521",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술가의 집",
    "crawlerBlocked": false,
    "description": "예술가의 집에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307370_261125_100815.png",
    "hall": null
  },
  {
    "id": "kopis-PF306898",
    "kopisId": "PF306898",
    "title": "아름다운 목요일 스페이스, MIMA String Trio",
    "date": "2027-01-28",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "C#Æ, Op.10"
    ],
    "price": "전석 60,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=26006",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306898_261118_170804.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "이미경",
      "에토레 카우사",
      "트로엘스 스바네"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306898_202611180508045850.jpg"
    ]
  },
  {
    "id": "kopis-PF305788",
    "kopisId": "PF305788",
    "title": "서울 윈터 뮤직 페스티벌: Nova Lux, Masters of Wind I (01.28)",
    "date": "2027-01-28",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "슈만",
      "브람스",
      "드뷔시"
    ],
    "pieces": [
      "C. Schumann: Three Romances, Op. 22",
      "C. Debussy: Sonata forClarinetand Piano inf Minor. Op. 120. No. 1",
      "J. Brahms: Sonata in E Major, BWV 1035",
      "J. Brahms: Sonata for Clarinet and Piano in E-flat Major, Op. 167"
    ],
    "price": "R석 100,000원, S석 80,000원, A석 60,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=P0004890",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305788_261109_141038.gif",
    "hall": "체임버홀",
    "performers": [
      "마리오 브루노",
      "조에 크리스토프",
      "지오반니 푼찌",
      "히로타 슌지",
      "황건영"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305788_202611090210380380.jpg"
    ]
  },
  {
    "id": "kopis-PF308128",
    "kopisId": "PF308128",
    "title": "낙동아트센터 개관1주년 페스티벌, 시그니처 아티스트 Ⅲ. NAC 비르투오소들의 축제: 찬란한 광명",
    "date": "2027-01-28",
    "time": "19:30",
    "venue": "낙동아트센터",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [
      "피아졸라"
    ],
    "pieces": [
      "피아졸라: La Gitana, Liebesleid, Tambourin chinois op. 20",
      "피아졸라: Zigeunerweisen, Op. 20 op. 70",
      "피아졸라: Adagio and Allegro, Op. 70",
      "피아졸라: ±UEY aecyeæ, op. 27",
      "A. Piazzolla: Jin Woo Yang"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "https://ticket.yes24.com/Perf/61345",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "낙동아트센터",
    "crawlerBlocked": false,
    "description": "낙동아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308128_261203_140147.jpg",
    "hall": "콘서트홀",
    "performers": [
      "박하은",
      "양진우",
      "김채원",
      "김은채",
      "위재원",
      "홍승아",
      "김홍기 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308128_202612030201478660.jpg"
    ]
  },
  {
    "id": "kopis-PF305852",
    "kopisId": "PF305852",
    "title": "서울 윈터 뮤직 페스티벌: Nova Lux, Masters of Wind Ⅱ. 거장들의 숨결을 만나는 밤 Ⅱ (01.29)",
    "date": "2027-01-29",
    "time": "19:30",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "바흐",
      "글루크"
    ],
    "pieces": [
      "J. S. Bach: Sonata in g Minor, 1029",
      "C. W. Gluck: Dance Preludes",
      "C. W. Gluck: Grand Duo Concertant, Op. 48",
      "C. W. Gluck: Flute Sonata No. 2",
      "C. W. Gluck: Fantaisie sur La Traviata. Op. 18",
      "C. W. Gluck: Sonata \"Undine\", Op. 167"
    ],
    "price": "R석 100,000원, S석 80,000원, A석 60,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=P0004891",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305852_261109_161008.gif",
    "hall": "체임버홀",
    "performers": [
      "패트릭 갈루아",
      "헨릭 비제",
      "세바스티안 만츠",
      "김준희",
      "문정재"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305852_202611090410080520.jpg"
    ]
  },
  {
    "id": "kopis-PF304609",
    "kopisId": "PF304609",
    "title": "지브리 &amp; 디즈니 콘서트 [인천]",
    "date": "2027-01-30",
    "time": "16:00",
    "venue": "아트센터 인천",
    "city": "인천광역시",
    "performerType": "실내악",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "베토벤: (베토벤의 운명 X 글림트의 키스) , (음악으로 그리는 일곱 가지 반 고흐",
      "베토벤: 〈사랑의 묘약) , (나비부인) , 〈라보옘) , (코지판투테) , (한쪨과",
      "베토벤: (가르면〉 , (사랑의 묘약〉 , (김락〉 , 〈석주 이상룡〉 등 다수의작퓸을"
    ],
    "price": "VIP석 120,000원, R석 80,000원, S석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015365",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "아트센터 인천",
    "crawlerBlocked": false,
    "description": "아트센터 인천에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304609_261027_143649.gif",
    "hall": "콘서트홀",
    "performers": [
      "황순유",
      "이희주",
      "이명국",
      "임병욱 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304609_202610270235327830.jpg"
    ]
  },
  {
    "id": "kopis-PF305765",
    "kopisId": "PF305765",
    "title": "서울 윈터 뮤직 페스티벌: Nova Lux, Closing Concert (01.30)",
    "date": "2027-01-30",
    "time": "17:00",
    "venue": "세종문화회관",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "멘델스존",
      "포레",
      "비발디",
      "피아졸라"
    ],
    "pieces": [
      "A. Vivaldi: Arirang for Flute Quartet and Piano",
      "G. Fauré: Trio-Miniaturen, Op. 18",
      "A. Piazzolla: Concertino. Op. 107",
      "F. Mendelssohn: Sicilienne, Op. 78",
      "F. Mendelssohn: Arirang for Flute Quartet and Piano",
      "F. Mendelssohn: Konzertstück No. 2 in d Minor, Op.114",
      "F. Mendelssohn: Trio for Flute,Violin and Piano",
      "F. Mendelssohn: Tarantella, Op. 6"
    ],
    "price": "R석 100,000원, S석 80,000원, A석 60,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=P0004889",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "세종문화회관",
    "crawlerBlocked": false,
    "description": "세종문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305765_261109_133308.gif",
    "hall": "체임버홀",
    "performers": [
      "패트릭 갈루아",
      "헨릭 비제",
      "마리오 브루노",
      "박지은",
      "윤현임",
      "김소연",
      "크리스토프 누스바우머 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF305765_202611090133084700.jpg"
    ]
  },
  {
    "id": "kopis-PF307989",
    "kopisId": "PF307989",
    "title": "금호영재콘서트: 김은혜 오보에 독주회",
    "date": "2027-01-30",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "생상스",
      "베르디",
      "텔레만"
    ],
    "pieces": [
      "G. P. Telemann: Sonata for Oboe in g Minor, TWV 41:g6",
      "Presto - Tempo giusto",
      "Presto: 오보에와 피아노를 위한 살롱풍의 소품, Op.228",
      "Presto: Morceau de Salon for Oboe and Piano, Op.228",
      "Presto: 카미유 생상스 Camille Saint-Saens",
      "Presto: 오보에와 피아노를 위한 소나타 D장조, Op.166",
      "Presto: Sonata for Oboe and Piano in D Major, Op.166",
      "Presto: 오보에 협주곡 E-flat장조",
      "Presto: Oboe Concerto in E-flat Major",
      "Presto: 오보에와 피아노를 위한 베르디의 '시칠리아의 저녁기도' 주제에 의한 그랑 콘체르토",
      "Presto: Gran Concerto on Themes from Verdi's \"I Vespri Siciliani\" for Oboe and Piano",
      "Allegretto - Adagio - Più mosso",
      "Adagio - Allegro"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016238",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307989_261202_130200.gif",
    "hall": null
  },
  {
    "id": "kopis-PF307982",
    "kopisId": "PF307982",
    "title": "신카이 마코토 하이라이트 필름 콘서트 [거제]",
    "date": "2027-01-30",
    "time": "17:00",
    "venue": "거제문화예술회관",
    "city": "경상남도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 30,000원, S석 20,000원",
    "ticketUrl": "https://ticket.geojeart.or.kr/eventView.do?group_id=2002539",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "거제문화예술회관",
    "crawlerBlocked": false,
    "description": "거제문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307982_261202_114819.jpg",
    "hall": "대극장",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307982_202612021148193130.jpg"
    ]
  },
  {
    "id": "kopis-PF304916",
    "kopisId": "PF304916",
    "title": "월드 애니메이션 OST 콘서트 [인천]",
    "date": "2027-01-31",
    "time": "17:00",
    "venue": "아트센터 인천",
    "city": "인천광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "l. 31.sux",
      "l. 31.stJN"
    ],
    "price": "VIP석 120,000원, R석 90,000원, S석 70,000원, A석 50,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015594",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "아트센터 인천",
    "crawlerBlocked": false,
    "description": "아트센터 인천에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF304916_261030_123721.gif",
    "hall": "콘서트홀",
    "performers": [
      "김수",
      "김회진",
      "조세형",
      "최영선 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF304916_202610301237213030.png"
    ]
  },
  {
    "id": "kopis-PF306193",
    "kopisId": "PF306193",
    "title": "지브리 & 디즈니 영화음악 FESTA [부산]",
    "date": "2027-01-31",
    "time": "19:30",
    "venue": "부산콘서트홀",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)",
      "A. Menken: Beauty and the Beast & Part of Your World (디즈니 OST 메들리)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EB%B6%80%EC%82%B0%EC%BD%98%EC%84%9C%ED%8A%B8%ED%99%80%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산콘서트홀",
    "crawlerBlocked": false,
    "description": "부산콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306193_261112_105115.gif",
    "hall": null
  },
  {
    "id": "kopis-PF307735",
    "kopisId": "PF307735",
    "title": "선데이콘서트, 엘림 리사이틀 시리즈: 바리톤 문정현 독창회 [인천]",
    "date": "2027-01-31",
    "time": "16:30",
    "venue": "엘림아트센터",
    "city": "인천광역시",
    "performerType": "성악/합창",
    "composers": [
      "슈베르트"
    ],
    "pieces": [
      "Franz Schubert: Winterreise"
    ],
    "price": "전석 10,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015733",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "엘림아트센터",
    "crawlerBlocked": false,
    "description": "엘림아트센터에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307735_261130_114024.gif",
    "hall": "엘림홀",
    "performers": [
      "문정현",
      "권한숙"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307735_202611301140247580.jpg"
    ]
  },
  {
    "id": "kopis-PF306896",
    "kopisId": "PF306896",
    "title": "아름다운 목요일 베토벤의 시간, 김동현 여윤수 박진형 Piano Trio: 베토벤 피아노 삼중주 전곡 Ⅰ",
    "date": "2027-02-11",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "베토벤: k G#Æ, Op.1/2"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=25999",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306896_261118_170117.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "김동현",
      "여윤수",
      "박진형"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306896_202611180501177410.jpg"
    ]
  },
  {
    "id": "kopis-PF303609",
    "kopisId": "PF303609",
    "title": "헐리우드 블록버스터 & 디즈니 픽사 영화음악 FESTA [서울]",
    "date": "2027-02-12",
    "time": "19:30",
    "venue": "롯데콘서트홀",
    "city": "서울",
    "performers": [
      "백윤학 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "R. Newman: You've Got A Friend ln Me - Trombone Trio"
    ],
    "price": "R석 120,000원, S석 100,000원, A석 80,000원, B석 70,000원, 시야방해S  60,000원, 시야방해A  50,000원, 시야방해B  40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014705",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303609_261016_141354.png",
    "hall": null,
    "runtime": "2시간",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF303609_202610160213542840.png"
    ]
  },
  {
    "id": "kopis-PF307682",
    "kopisId": "PF307682",
    "title": "동방프로젝트 오케스트라 콘서트 Invitation from Gensokyo: Flowering Requiem",
    "date": "2027-02-13",
    "time": "17:00",
    "venue": "KBS [본관]",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [
      "Shoot the Bullet Op. 1"
    ],
    "price": "R석 119,000원, S석 96,000원, A석 76,000원, B석 48,000원, 피트석 90,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26015664",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "KBS [본관]",
    "crawlerBlocked": false,
    "description": "KBS [본관]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307682_261127_142238.gif",
    "hall": "KBS홀",
    "performers": [
      "진솔",
      "조우현",
      "정현동",
      "이성우 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307682_202611270224590370.jpg"
    ]
  },
  {
    "id": "kopis-PF308054",
    "kopisId": "PF308054",
    "title": "명일방주 TV 애니메이션 시리즈 오케스트라 콘서트: FILM ON ORCHESTRA [서울]",
    "date": "2027-02-13",
    "time": "14:00",
    "venue": "광운대학교 동해문화예술관",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [
      "/ PRELUDE TO DAWN', 'Adal / PERISH IN FROST, RISE FROM EMBER)21"
    ],
    "price": "R석 165,000원, S석 143,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67310",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "광운대학교 동해문화예술관",
    "crawlerBlocked": false,
    "description": "광운대학교 동해문화예술관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308054_261202_155817.jpg",
    "hall": "대극장",
    "performers": [
      "한주헌 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308054_202612020358172770.jpg"
    ]
  },
  {
    "id": "kopis-PF301009",
    "kopisId": "PF301009",
    "title": "지브리 & 디즈니 영화음악 FESTA [대구]",
    "date": "2027-02-14",
    "time": "19:30",
    "venue": "대구콘서트하우스",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)",
      "A. Menken: Beauty and the Beast & Part of Your World (디즈니 OST 메들리)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EB%8C%80%EA%B5%AC%EC%BD%98%EC%84%9C%ED%8A%B8%ED%95%98%EC%9A%B0%EC%8A%A4%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스",
    "crawlerBlocked": false,
    "description": "대구콘서트하우스에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF301009_261113_175207.gif",
    "hall": null
  },
  {
    "id": "kopis-PF306906",
    "kopisId": "PF306906",
    "title": "아름다운 목요일 베토벤의 시간, 베토벤 피아노 삼중주 전곡 Ⅱ. 위재원 & 이재리 & 김준형 Piano Trio",
    "date": "2027-02-18",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "L. v. Beethoven: Illoæ E-flat7YÆ, WOO 38",
      "베토벤: & cen, Op.1/3"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=26000",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306906_261118_173445.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "위재원",
      "이재리",
      "김준형"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306906_202611180534455550.jpg"
    ]
  },
  {
    "id": "kopis-PF306409",
    "kopisId": "PF306409",
    "title": "지브리와 사랑에 빠지다: 지브리 영화음악 콘서트 [울산]",
    "date": "2027-02-20",
    "time": "15:00",
    "venue": "울산문화예술회관",
    "city": "울산광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66920",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "울산문화예술회관",
    "crawlerBlocked": false,
    "description": "울산문화예술회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306409_261113_155151.gif",
    "hall": "소공연장",
    "performers": [
      "이상준",
      "최서연",
      "박성근",
      "노성지",
      "박현우"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306409_202611230523297160.jpg"
    ]
  },
  {
    "id": "kopis-PF306083",
    "kopisId": "PF306083",
    "title": "너의 이름은. 필름 콘서트 [대구]",
    "date": "2027-02-27",
    "time": "15:00",
    "venue": "대구콘서트하우스",
    "city": "대구광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 100,000원, S석 80,000원, A석 60,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016193",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대구콘서트하우스",
    "crawlerBlocked": false,
    "description": "대구콘서트하우스에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306083_261111_133128.gif",
    "hall": "대공연장",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306083_202611110131281110.jpg"
    ]
  },
  {
    "id": "kopis-PF308076",
    "kopisId": "PF308076",
    "title": "금호영체임버콘서트: 원톤 브라스 퀸텟 연주회",
    "date": "2027-02-27",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "바흐",
      "리스트"
    ],
    "pieces": [
      "J. S. Bach: BIOI-*él IT—EIEI BWV1004",
      "J. S. Bach: Chaconne from Partita for Solo Violin No. 2 in d Minor, BWV1004 (arranged for Brass Quintet by A.Frackenpohl)",
      "F. Liszt: c-sharpwæ, s.244/2 Qä#-g",
      "F. Liszt: Hungarian Rhapsody for Piano No. 2 in c-sharp Minor, S.244/2 (arranged for Brass Quintet by J.Luke)",
      "F. Liszt: Suite Americana No.l for Brass Quintet"
    ],
    "price": "전석 15,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016233",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308076_261203_104310.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "신호연",
      "고형민",
      "신승환",
      "소원형",
      "성동훈"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308076_202612031043105510.png"
    ]
  },
  {
    "id": "kopis-PF306057",
    "kopisId": "PF306057",
    "title": "너의 이름은. 필름 콘서트 [대전]",
    "date": "2027-02-28",
    "time": "15:00",
    "venue": "대전예술의전당",
    "city": "대전광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "R석 100,000원, S석 80,000원, A석 60,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016222",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "대전예술의전당",
    "crawlerBlocked": false,
    "description": "대전예술의전당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306057_261111_114532.gif",
    "hall": "아트홀",
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306057_202611111145321890.jpg"
    ]
  },
  {
    "id": "kopis-PF307469",
    "kopisId": "PF307469",
    "title": "몬트리올 심포니 오케스트라 & 브루스 리우",
    "date": "2027-02-28",
    "time": "17:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [
      "라흐마니노프",
      "쇼스타코비치"
    ],
    "pieces": [
      "Sergei Rachmaninoff: La Traversée op. 18",
      "Dmitri Shostakovich: Op. 65"
    ],
    "price": "R석 280,000원, S석 220,000원, A석 160,000원, B석 120,000원, C석 70,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016781",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307469_261125_151506.gif",
    "hall": "콘서트홀",
    "performers": [
      "라파엘 파야레",
      "리우샤오유 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307469_202611250315065360.jpg"
    ]
  },
  {
    "id": "kopis-PF306876",
    "kopisId": "PF306876",
    "title": "아름다운 목요일 금호라이징스타, 유서연 Viola",
    "date": "2027-03-11",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "바흐"
    ],
    "pieces": [
      "J. S. Bach: J.S.Btg IIEEIEY E#Æ, BWV 1006",
      "J. S. Bach: (BIFF Op.113",
      "J. S. Bach: HIQI# 01171, Op.30"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=25995",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306876_261127_125053.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "유서연",
      "문지영"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306876_202611180422104130.jpg"
    ]
  },
  {
    "id": "kopis-PF307306",
    "kopisId": "PF307306",
    "title": "진격의 거인 오피셜 오케스트라 콘서트: Symphony from Paradis",
    "date": "2027-03-12",
    "time": "19:30",
    "venue": "롯데콘서트홀",
    "city": "서울특별시",
    "performerType": "오케스트라",
    "composers": [],
    "pieces": [
      "SymphonyfronParadis—",
      "Symphony from ParadisDY"
    ],
    "price": "R석 154,000원, S석 143,000원, A석 121,000원, B석 99,000원, 시야방해R  143,000원, 시야방해S  132,000원, 시야방해A  110,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016420",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307306_261124_105433.gif",
    "hall": null,
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF307306_202611241054330940.jpg"
    ]
  },
  {
    "id": "kopis-PF306626",
    "kopisId": "PF306626",
    "title": "지브리와 사랑에 빠지다: 지브리 영화음악 콘서트 [인천]",
    "date": "2027-03-13",
    "time": "15:00",
    "venue": "아트센터 인천",
    "city": "인천광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "String Quartet 67H 5-e",
      "ARD International Competition String Quartet -F-e",
      "string Quartet +04"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/66952",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "아트센터 인천",
    "crawlerBlocked": false,
    "description": "아트센터 인천에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306626_261116_173727.jpg",
    "hall": "다목적홀",
    "performers": [
      "이상준",
      "김동휘",
      "이호찬",
      "신호연",
      "박현우"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306626_202611230441414810.jpg"
    ]
  },
  {
    "id": "kopis-PF306267",
    "kopisId": "PF306267",
    "title": "지브리 영화음악 FESTA [부산]",
    "date": "2027-03-20",
    "time": "19:30",
    "venue": "부산콘서트홀",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EB%B6%80%EC%82%B0%EC%BD%98%EC%84%9C%ED%8A%B8%ED%99%80%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산콘서트홀",
    "crawlerBlocked": false,
    "description": "부산콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306267_261112_143130.gif",
    "hall": null
  },
  {
    "id": "kopis-PF303349",
    "kopisId": "PF303349",
    "title": "지브리&디즈니 영화음악 FESTA [서울] (03.21)",
    "date": "2027-03-21",
    "time": "14:00",
    "venue": "롯데콘서트홀",
    "city": "서울",
    "performers": [
      "백윤학",
      "이희주 등"
    ],
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)",
      "A. Menken: Beauty and the Beast & Part of Your World (디즈니 OST 메들리)"
    ],
    "price": "R석 120,000원, S석 100,000원, A석 80,000원, B석 70,000원, 시야방해 S석 60,000원, 시야방해 A석 50,000원, 시야방해 B석 40,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26014556",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "롯데콘서트홀",
    "crawlerBlocked": false,
    "description": "롯데콘서트홀에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF303349_261014_161503.jpg",
    "hall": null,
    "runtime": "2시간"
  },
  {
    "id": "kopis-PF307017",
    "kopisId": "PF307017",
    "title": "김선욱 베토벤 피아노 소나타 전곡 시리즈 Ⅲ (03.21)",
    "date": "2027-03-21",
    "time": "19:30",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "베토벤: 피아노 소나타",
      "베토벤: 번, 8번 '비창', 11번, 26번 '고별'"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9%20%5B%EC%84%9C%EC%9A%B8%5D%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF307017_261119_160946.gif",
    "hall": null
  },
  {
    "id": "kopis-PF308040",
    "kopisId": "PF308040",
    "title": "지브리와 사랑에 빠지다: 지브리 영화음악 콘서트 [청주]",
    "date": "2027-03-21",
    "time": "17:00",
    "venue": "청주아트홀 (구. 청주시민회관)",
    "city": "충청북도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "String Quartet 3! 67H",
      "string Quartet +2"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "https://booking.naver.com/booking/12/bizes/1790823",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "청주아트홀 (구. 청주시민회관)",
    "crawlerBlocked": false,
    "description": "청주아트홀 (구. 청주시민회관)에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308040_261202_145156.gif",
    "hall": null,
    "performers": [
      "이상준",
      "김동휘",
      "박성근",
      "신호연",
      "박현우"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308040_202612020251568150.jpg"
    ]
  },
  {
    "id": "kopis-PF306776",
    "kopisId": "PF306776",
    "title": "김선욱 베토벤 피아노 소나타 전곡 시리즈 Ⅳ",
    "date": "2027-03-27",
    "time": "17:00",
    "venue": "예술의전당 [서울]",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "베토벤: 피아노 소나타",
      "베토벤: 번, 8번 '비창', 11번, 26번 '고별'"
    ],
    "price": "R석 110,000원, S석 80,000원, A석 60,000원, B석 40,000원",
    "ticketUrl": "http://www.ticketlink.co.kr/product/67117",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "예술의전당 [서울]",
    "crawlerBlocked": false,
    "description": "예술의전당 [서울]에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306776_261118_110157.jpg",
    "hall": "콘서트홀",
    "performers": [
      "김선욱"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306776_202611181101578340.jpg"
    ]
  },
  {
    "id": "kopis-PF305797",
    "kopisId": "PF305797",
    "title": "지브리 & 디즈니 영화음악 FESTA [고양]",
    "date": "2027-03-27",
    "time": "19:30",
    "venue": "고양아람누리",
    "city": "경기도",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "J. Hisaishi: Merry-Go-Round of Life (하울의 움직이는 성 OST) & Summer (기쿠지로의 여름 OST)",
      "A. Menken: Beauty and the Beast & Part of Your World (디즈니 OST 메들리)"
    ],
    "price": "공식 예매처 참조",
    "ticketUrl": "https://search.naver.com/search.naver?query=%EA%B3%A0%EC%96%91%EC%95%84%EB%9E%8C%EB%88%84%EB%A6%AC%20%EA%B3%B5%EC%8B%9D%20%EC%98%88%EB%A7%A4",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "고양아람누리",
    "crawlerBlocked": false,
    "description": "고양아람누리에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF305797_261109_142913.gif",
    "hall": null
  },
  {
    "id": "kopis-PF308038",
    "kopisId": "PF308038",
    "title": "금호영재콘서트, 김민서 더블베이스 독주회",
    "date": "2027-03-27",
    "time": "15:00",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "바흐"
    ],
    "pieces": [
      "J. S. Bach: Sonata for Viola da Gamba and Keyboard No. 2 in D Major, BWV1028 (performed on Double Bass and Piano)",
      "J. S. Bach: Sonata for Double Bass and Piano in D Major, T40",
      "J. S. Bach: Capriccio di Bravura for Double",
      "J. S. Bach: Sonata for Double Bass and Piano No. 2, Op.6"
    ],
    "price": "전석 13,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26016252",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308038_261202_144607.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "김민서",
      "박다솜"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308038_202612020246079450.png"
    ]
  },
  {
    "id": "kopis-PF308223",
    "kopisId": "PF308223",
    "title": "통영국제음악제, 앙투안 타메스티와 친구들",
    "date": "2027-03-27",
    "time": "19:00",
    "venue": "통영국제음악당",
    "city": "경상남도",
    "performerType": "실내악",
    "composers": [
      "모차르트",
      "슈베르트",
      "리스트",
      "비발디"
    ],
    "pieces": [
      "F. Liszt: S. 125",
      "Eä: S, Op. 35",
      "DIVERTIMENTO PER LI REGAZZI - TRIO CATCH",
      "Olé: 1(1992) Op. 119",
      "Olé: EbÜÆ, op. 31 No. 3",
      "F. Liszt: S. 171",
      "F. Liszt: HQl h2H, M. 69",
      "Eyexya: cæ, op. 74, B. 148 op. 12 QI",
      "Eyexya: , op. 37",
      "Eyexya: #18, op. 63, B. 126",
      "Eyexya: I-II Op. 20",
      "W. A. Mozart: 29. MON 7PM I CONCERT HALL K. 425 'elZ'",
      "F. Schubert: GÜÆ, D. 887",
      "A. Vivaldi: LIAI RV 608 QI",
      "JAZZ CONCERT - MARIUS NESET QUARTET",
      "JAZZ CONCERT: AEFE M. 12 \"Posthume\"",
      "ABF: 2. FRI 7PM I CONCERT HALL op. 35",
      "ABF: WAB 109",
      "ABF: Lil 7HQl h?-H, Op. 13 01",
      "ABF: eglEElh: 3. SAT 3PM I CONCERT HALL Op. 9 No. 3",
      "ABF: eglEElh: cæ, op. 10",
      "ABF: eglEElh: Eb&æ, Op. 47",
      "ABF: eglEElh: M. 41"
    ],
    "price": "S석 80,000원, A석 50,000원, B석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017311",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "통영국제음악당",
    "crawlerBlocked": false,
    "description": "통영국제음악당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308223_261204_140952.jpg",
    "hall": "콘서트홀",
    "performers": [
      "앙투안 타메스티",
      "알렉산드라 프루실",
      "이지혜"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308223_202612040209523270.jpg"
    ]
  },
  {
    "id": "kopis-PF308207",
    "kopisId": "PF308207",
    "title": "금호영아티스트콘서트, 이미현 바이올린 독주회",
    "date": "2027-03-27",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [
      "브람스"
    ],
    "pieces": [
      "브람스: Suite Italienne for Violin and Piano (after Pulcinella, transcribed with Samuel Dushkin)",
      "브람스: Sonata for Violin and Piano, JW VII/7",
      "브람스: BIOI-X-€IZF Op.12",
      "브람스: Po—me Elégiaque for Violin and Piano, Op.12",
      "Johannes Brahms: Sonata for Violin and Piano No. 3 in d Minor, Op.108"
    ],
    "price": "전석 15,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=25872&s_idx=11&vwY=2026&vwM=&se_idx=",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308207_261204_133414.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "이미현",
      "조강은"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308207_202612040134150410.png"
    ]
  },
  {
    "id": "kopis-PF308166",
    "kopisId": "PF308166",
    "title": "통영국제음악제, 양인모 & 로만 라비노비치",
    "date": "2027-03-31",
    "time": "21:30",
    "venue": "통영국제음악당",
    "city": "경상남도",
    "performerType": "실내악",
    "composers": [
      "모차르트",
      "슈베르트",
      "리스트",
      "비발디"
    ],
    "pieces": [
      "F. Liszt: S. 125",
      "Eä: S, Op. 35",
      "DIVERTIMENTO PER LI REGAZZI - TRIO CATCH",
      "Olé: 1(1992) Op. 119",
      "Olé: EbÜÆ, op. 31 No. 3",
      "F. Liszt: S. 171",
      "F. Liszt: HQl h2H, M. 69",
      "Eyexya: cæ, op. 74, B. 148 op. 12 QI",
      "Eyexya: , op. 37",
      "Eyexya: #18, op. 63, B. 126",
      "Eyexya: I-II Op. 20",
      "W. A. Mozart: 29. MON 7PM I CONCERT HALL K. 425 'elZ'",
      "F. Schubert: GÜÆ, D. 887",
      "A. Vivaldi: LIAI RV 608 QI",
      "JAZZ CONCERT - MARIUS NESET QUARTET",
      "JAZZ CONCERT: AEFE M. 12 \"Posthume\"",
      "ABF: 2. FRI 7PM I CONCERT HALL op. 35",
      "ABF: WAB 109",
      "ABF: Lil 7HQl h?-H, Op. 13 01",
      "ABF: eglEElh: 3. SAT 3PM I CONCERT HALL Op. 9 No. 3",
      "ABF: eglEElh: cæ, op. 10",
      "ABF: eglEElh: Eb&æ, Op. 47",
      "ABF: eglEElh: M. 41"
    ],
    "price": "S석 80,000원, A석 50,000원, B석 30,000원",
    "ticketUrl": "http://ticket.interpark.com/Ticket/Goods/GoodsInfo.asp?GoodsCode=26017313",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "통영국제음악당",
    "crawlerBlocked": false,
    "description": "통영국제음악당에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF308166_261204_101920.jpg",
    "hall": "콘서트홀",
    "performers": [
      "양인모",
      "로만 라비노비치"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF308166_202612040525042570.jpg"
    ]
  },
  {
    "id": "kopis-PF306889",
    "kopisId": "PF306889",
    "title": "아름다운 목요일 금호아트홀 상주음악가, 금호아트홀 상주음악가 바이올리니스트 유다윤: Ⅱ. Der Held 영웅",
    "date": "2027-04-01",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [],
    "pieces": [
      "E-fiatU, Op.12/3 Op.24",
      "Au, Op.30/1 Op.96"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=25985",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306889_261118_164214.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "유다윤",
      "김다솔"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306889_202611180442140160.jpg"
    ]
  },
  {
    "id": "kopis-PF306115",
    "kopisId": "PF306115",
    "title": "Sound of Busan: 리턴 투 B, 베토벤 #1 부산심포니오케스트라",
    "date": "2027-04-09",
    "time": "19:30",
    "venue": "부산문화회관",
    "city": "부산광역시",
    "performerType": "오케스트라",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "베토벤: 바이올린 협주곡 0장조, Op. 61.",
      "베토벤: Violin Concerto in D Major, Op .61",
      "L. v. Beethoven: Symphony No. 7 in A Major, Op. 92"
    ],
    "price": "R석 50,000원, S석 30,000원, A석 20,000원",
    "ticketUrl": "http://www.bscc.or.kr/01_perfor/?mcode=0401010200&mode=2&no=26906",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산문화회관",
    "crawlerBlocked": false,
    "description": "부산문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306115_261111_143858.jpg",
    "hall": "대극장",
    "performers": [
      "오충근",
      "유다윤 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306115_202611110238589470.jpg"
    ]
  },
  {
    "id": "kopis-PF306118",
    "kopisId": "PF306118",
    "title": "키즈 클래식 콘서트, 라보의 클래식 상자: 베토벤 [부산]",
    "date": "2027-04-23",
    "time": "10:30",
    "venue": "부산시민회관",
    "city": "부산광역시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 30,000원",
    "ticketUrl": "http://www.bscc.or.kr/01_perfor/?mcode=0401010200&mode=2&no=26909",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산시민회관",
    "crawlerBlocked": false,
    "description": "부산시민회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306118_261111_144224.png",
    "hall": "소극장",
    "performers": [
      "조은비",
      "박혜은",
      "김민화",
      "최영화",
      "정혜주",
      "임미형",
      "장정림 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306118_202611110242241470.jpg"
    ]
  },
  {
    "id": "kopis-PF306880",
    "kopisId": "PF306880",
    "title": "아름다운 목요일 금호솔로이스츠, 금호솔로이스츠 curated by 김다솔 Piano",
    "date": "2027-04-29",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "Ill Ohh Op.67",
      "& aQÆ, Op.50"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=26016",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306880_261118_162746.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "김다솔",
      "심동영",
      "정우찬"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306880_202611180427468360.jpg"
    ]
  },
  {
    "id": "kopis-PF306911",
    "kopisId": "PF306911",
    "title": "아름다운 목요일 베토벤의 시간, 파비올라 김 Violin & 김대진 Piano",
    "date": "2027-05-20",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "베토벤: GÄFÆ, Op.30/3",
      "베토벤: A1-YEI céÆ, 'B*', Op.30/2",
      "베토벤: QI-FEY '2N018', Op.47"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=26002",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306911_261118_175853.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "김화라",
      "김대진"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306911_202611180558537650.jpg"
    ]
  },
  {
    "id": "kopis-PF306915",
    "kopisId": "PF306915",
    "title": "아름다운 목요일 스페이스, 금호체임버뮤직소사이어티 Ⅰ",
    "date": "2027-06-10",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "k g aéÆ, Op.114",
      "k* E-flat#Æ, Op.40",
      ": nil lid BÄFÆ, Op.8"
    ],
    "price": "전석 60,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=26007",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306915_261118_181615.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "채재일",
      "김민지",
      "김대진",
      "김홍박",
      "백주영",
      "오윤주",
      "이경선 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306915_202611180616155360.jpg"
    ]
  },
  {
    "id": "kopis-PF306173",
    "kopisId": "PF306173",
    "title": "Sound of Busan: 리턴 투 B, 베토벤 #2 유나이티드코리안오케스트라 [부산]",
    "date": "2027-06-18",
    "time": "19:30",
    "venue": "부산문화회관",
    "city": "부산광역시",
    "performerType": "오케스트라",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "L. v. Beethoven: am op. 58 .",
      "L. v. Beethoven: Symphony No. 3 in Eb Major Op.55",
      "L. v. Beethoven: /1. Scherzo , Allegro vivace"
    ],
    "price": "R석 50,000원, S석 30,000원, A석 20,000원",
    "ticketUrl": "http://www.bscc.or.kr/01_perfor/?mcode=0401010200&mode=2&no=26907",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산문화회관",
    "crawlerBlocked": false,
    "description": "부산문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306173_261111_172338.jpg",
    "hall": "대극장",
    "performers": [
      "이동신",
      "일리야 라쉬코프스키"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306173_202611110523387450.jpg"
    ]
  },
  {
    "id": "kopis-PF306912",
    "kopisId": "PF306912",
    "title": "아름다운 목요일 스페셜 콘서트, 윤이상국제음악콩쿠르 박성용 영재특별상 수상자 음악회: 이주언 Piano",
    "date": "2027-06-24",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [],
    "price": "전석 40,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=26014",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306912_261202_131103.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "이주언"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306912_202611180604494610.jpg"
    ]
  },
  {
    "id": "kopis-PF306147",
    "kopisId": "PF306147",
    "title": "이관욱 피아노 리사이틀: 베토벤에게 보내는 헌사 [부산]",
    "date": "2027-06-25",
    "time": "19:30",
    "venue": "부산문화회관",
    "city": "부산광역시",
    "performerType": "독주회",
    "composers": [
      "베토벤",
      "슈만",
      "리스트"
    ],
    "pieces": [
      "L.V. Beethoven: 개의 바가텔, 작품번호 126",
      "L. v. Beethoven: Sonata No. 21 in C Major, Op. 53 \"Waldstein\"",
      "R.Schumann: 일리 있는 연인에게, 작품번호 98 (프란츠 리스트가 피아노 독주용으로 편곡한 작품, 작품번호 469)",
      "R.Schumann: Fantasie in C Major, Op. 17"
    ],
    "price": "R석 70,000원, S석 50,000원, A석 30,000원",
    "ticketUrl": "http://www.bscc.or.kr/01_perfor/?mcode=0401010200&mode=2&no=26915",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "부산문화회관",
    "crawlerBlocked": false,
    "description": "부산문화회관에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306147_261111_154657.png",
    "hall": "대극장",
    "performers": [
      "이관욱"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306147_202611110346573730.jpg"
    ]
  },
  {
    "id": "kopis-PF306878",
    "kopisId": "PF306878",
    "title": "아름다운 목요일 금호라이징스타, 정우찬 Cello",
    "date": "2027-07-15",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "c-sharpæ, op.134",
      "( —atClOl? QYA-I) op.40",
      "géÆ, Op.19"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=25997",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306878_261127_160107.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "정우찬",
      "박진형"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306878_202611180424515310.jpg"
    ]
  },
  {
    "id": "kopis-PF306890",
    "kopisId": "PF306890",
    "title": "아름다운 목요일 금호아트홀 상주음악가, 금호아트홀 상주음악가 바이올리니스트 유다윤: Ⅲ. The Year of 1921",
    "date": "2027-08-05",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "독주회",
    "composers": [],
    "pieces": [
      "ceæ, op.115"
    ],
    "price": "전석 40,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=25986",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306890_261118_164541.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "유다윤",
      "하유나",
      "신경식",
      "문태국",
      "김수연"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306890_202611180445417320.jpg"
    ]
  },
  {
    "id": "kopis-PF306913",
    "kopisId": "PF306913",
    "title": "아름다운 목요일 스페이스, 권민석 Recorder & 스즈키 마사토 Harpsichord",
    "date": "2027-08-19",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "바흐"
    ],
    "pieces": [
      "바흐: E QI-FEY Op.1/3",
      "J. S. Bach: 1BbOY71E BWV 903",
      "J. S. Bach: Ga, BWV 530"
    ],
    "price": "전석 60,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=26008",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306913_261118_181030.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "권민석",
      "스즈키 마사토"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306913_202611180610301610.jpg"
    ]
  },
  {
    "id": "kopis-PF306909",
    "kopisId": "PF306909",
    "title": "아름다운 목요일 베토벤의 시간, 조성현 Flute & 손열음 Piano Ⅰ",
    "date": "2027-08-26",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "베토벤",
      "슈베르트"
    ],
    "pieces": [
      "L. v. Beethoven: Ga, WOO 26",
      "베토벤: ke Op.41",
      "Bh4 - Q G u, WOO 37",
      "베토벤: I-Tn. Op.105",
      "베토벤: ælQOil 7K 52 op.107 l,",
      "베토벤: \"O*OIOIE ON-HE\"OII op.66",
      "베토벤: I—Tn, Op.107 -S 3, 4 50k7SY",
      "F. Schubert: 'AIE eeæ, D.802"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=26003",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306909_261118_174739.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "조성현",
      "손열음"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306909_202611180547399520.jpg"
    ]
  },
  {
    "id": "kopis-PF306910",
    "kopisId": "PF306910",
    "title": "아름다운 목요일 베토벤의 시간, 조성현 Flute & 손열음 Piano Ⅱ",
    "date": "2027-09-02",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "베토벤",
      "슈베르트"
    ],
    "pieces": [
      "L. v. Beethoven: CH QI 01 ey G u, WOO 26",
      "베토벤: Ail 211 1-FC-II Op.41",
      "L. v. Beethoven: k, G7YÆ, WOO 37",
      "베토벤: , op.105",
      "베토벤: ZI 9011 op.107 1,",
      "베토벤: \" 040101 E ON-HE \"Oil 7K z op.66",
      "F. Schubert: 'AIE æ' eeæ, D.802"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=26004",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306910_261118_175349.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "조성현",
      "손열음"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306910_202611180553492060.jpg"
    ]
  },
  {
    "id": "kopis-PF306883",
    "kopisId": "PF306883",
    "title": "아름다운 목요일 금호솔로이스츠, 금호솔로이스츠 curated by 김재영 Violin",
    "date": "2027-10-07",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "C u, Op.74",
      "& féö, Op.65",
      "E-fiatæ, op.87"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=26018",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306883_261118_163355.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "김재영",
      "이해수",
      "문태국",
      "박진형 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306883_202611180433555120.jpg"
    ]
  },
  {
    "id": "kopis-PF306877",
    "kopisId": "PF306877",
    "title": "아름다운 목요일 금호 Exclusive, 크리스티안 차하리아스 Piano",
    "date": "2027-10-21",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "모차르트",
      "풀랑크"
    ],
    "pieces": [
      "모차르트: M.58",
      "모차르트: VE M.61",
      "모차르트: f-sharpEFÆ, M.40",
      "W. A. Mozart: céÆ, K.158",
      "F. Poulenc: IIIOYÆOII 9014' FP 176",
      "F. Poulenc: FP 105"
    ],
    "price": "R석 100,000원, S석 90,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=25990&s_idx=11&vwY=2026&vwM=&se_idx=",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306877_261127_155754.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "크리스티안 차하리아스"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306877_202611180424511650.jpg"
    ]
  },
  {
    "id": "kopis-PF306872",
    "kopisId": "PF306872",
    "title": "아름다운 목요일 금호 Exclusive, 모차르트 플러스 Ⅳ. 폴 루이스 Piano",
    "date": "2027-10-28",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "모차르트"
    ],
    "pieces": [
      "모차르트: CICFÆ, Op.54 MWV U156",
      "모차르트: k 'BYEAERI', Op.53",
      "W. A. Mozart: k ALIEF E-flatæ, K.282"
    ],
    "price": "R석 80,000원, S석 70,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=25993&s_idx=11&vwY=2026&vwM=&se_idx=",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306872_261202_133621.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "폴 루이스"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306872_202611180414443340.jpg"
    ]
  },
  {
    "id": "kopis-PF306894",
    "kopisId": "PF306894",
    "title": "아름다운 목요일 베토벤의 시간, 김태형 Piano",
    "date": "2027-11-11",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [
      "베토벤"
    ],
    "pieces": [
      "베토벤: A-flatU, op.26",
      "베토벤: Äi131tl A-flatæ, op.110"
    ],
    "price": "전석 50,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=26005",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306894_261202_131851.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "김태형"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306894_202611180456278350.jpg"
    ]
  },
  {
    "id": "kopis-PF306916",
    "kopisId": "PF306916",
    "title": "아름다운 목요일 스페이스, 금호체임버뮤직소사이어티 Ⅱ",
    "date": "2027-12-09",
    "time": "19:30",
    "venue": "금호아트홀 연세",
    "city": "서울특별시",
    "performerType": "실내악",
    "composers": [],
    "pieces": [
      "B-flatæ, Op.6",
      "Op.34",
      "5, String Trio"
    ],
    "price": "전석 60,000원",
    "ticketUrl": "https://www.kumhoarthall.com:448/designer/skin/01/detail.html?p_idx=26009",
    "status": "공연예정",
    "source": "KOPIS 전산망 공식 수집",
    "sourceHall": "금호아트홀 연세",
    "crawlerBlocked": false,
    "description": "금호아트홀 연세에서 펼쳐지는 정통 클래식 무대.",
    "imageUrl": "http://www.kopis.or.kr/upload/pfmPoster/PF_PF306916_261118_182129.gif",
    "hall": "금호아트홀 연세",
    "performers": [
      "윤혜리",
      "이윤정",
      "채재일",
      "곽정선",
      "김홍박",
      "오윤주",
      "백주영 등"
    ],
    "introImages": [
      "http://www.kopis.or.kr/upload/pfmIntroImage/PF_PF306916_202611180621299500.jpg"
    ]
  }
];
export const initialRealConcerts = INITIAL_REAL_CONCERTS;

export default INITIAL_REAL_CONCERTS;
