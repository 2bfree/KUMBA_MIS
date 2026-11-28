export type Product = {id:string; name:string; english:string; price:number; category:string; image:number; tag?:string; description:string; allergens:string; kcal:number};
export const products:Product[] = [
 {id:'vanilla',name:'클래식 글레이즈',english:'Classic Glaze',price:3200,category:'시그니처',image:0,tag:'SIGNATURE',description:'가볍게 바삭한 설탕 코팅 아래, 결결이 부드러운 브리오슈 도우. 매일 다시 찾고 싶은 가장 클래식한 한 입입니다.',allergens:'밀, 우유, 달걀, 대두',kcal:285},
 {id:'strawberry',name:'스트로베리 블러시',english:'Strawberry Blush',price:4200,category:'시그니처',image:1,tag:'BEST LOVED',description:'딸기의 산뜻한 향과 부드러운 글레이즈. 동결건조 딸기를 더해 달콤한 끝맛에 작은 새콤함을 남깁니다.',allergens:'밀, 우유, 달걀, 대두',kcal:320},
 {id:'chocolate',name:'다크 초콜릿',english:'Dark Chocolate',price:3900,category:'시그니처',image:2,description:'풍부한 카카오의 깊은 맛을 담은 다크 초콜릿 글레이즈. 따뜻한 아메리카노와 가장 잘 어울립니다.',allergens:'밀, 우유, 달걀, 대두',kcal:345},
 {id:'pistachio',name:'피스타치오 가든',english:'Pistachio Garden',price:4800,category:'시그니처',image:3,tag:'A LITTLE SPECIAL',description:'고소한 피스타치오 크림을 부드럽게 입히고, 잘게 부순 피스타치오를 더했습니다. 커피 한 잔과 천천히 즐겨보세요.',allergens:'밀, 우유, 달걀, 대두, 견과류(피스타치오)',kcal:365},
 {id:'caramel',name:'솔티드 캐러멜',english:'Salted Caramel',price:4300,category:'시즌 메뉴',image:4,tag:'SEASONAL',description:'짙은 캐러멜의 달콤함에 소금 한 꼬집. 쌀쌀한 날, 따뜻한 라테와 함께하면 더욱 좋은 도넛입니다.',allergens:'밀, 우유, 달걀, 대두',kcal:340},
 {id:'cinnamon',name:'시나몬 데이',english:'Cinnamon Day',price:3500,category:'시즌 메뉴',image:5,tag:'SEASONAL',description:'포근한 시나몬 향과 사각거리는 설탕. 막 구운 듯 따스한 풍미를 차분하게 즐겨보세요.',allergens:'밀, 우유, 달걀, 대두',kcal:290},
 {id:'americano',name:'데일리 아메리카노',english:'Daily Americano',price:3800,category:'커피 & 음료',image:6,description:'초콜릿과 구운 견과의 향이 은은한 데일리 블렌드. 도넛의 달콤함을 편안하게 이어주는 한 잔입니다.',allergens:'없음 (동일 제조 공간에서 우유 사용)',kcal:10},
 {id:'latte',name:'오트 바닐라 라테',english:'Oat Vanilla Latte',price:4800,category:'커피 & 음료',image:7,description:'고소한 오트 음료와 에스프레소에 바닐라 향을 더했습니다. 부드러운 오후를 위한 커피입니다.',allergens:'귀리, 대두 (동일 제조 공간에서 우유 사용)',kcal:180},
 {id:'gift',name:'시그니처 기프트 박스',english:'The Sharing Box · 6 pcs',price:22000,category:'기프트 박스',image:8,tag:'BETTER TOGETHER',description:'클래식 글레이즈, 스트로베리, 다크 초콜릿, 피스타치오, 캐러멜, 시나몬 각 1개. 고마운 사람과 여섯 가지 즐거움을 나눠보세요.',allergens:'밀, 우유, 달걀, 대두, 견과류(피스타치오)',kcal:1945}
];
export const stores = [
 {id:'seongsu',name:'성수 아틀리에',english:'Seongsu Atelier',district:'서울 성동구',address:'서울 성동구 연무장길 · 성수역 인근',description:'공장 골목 사이, 커피 향과 도넛을 만나는 작은 아틀리에. 긴 테이블에서 여유를 즐기거나 산책길에 가볍게 픽업해 보세요.',hours:'09:00–21:00',open:9,close:21,tags:['매장 취식','테이크아웃','픽업 존'],image:'./images/store.jpg',lat:37.5445,lng:127.0557},
 {id:'yeonnam',name:'연남 가든',english:'Yeonnam Garden',district:'서울 마포구',address:'서울 마포구 동교로 · 경의선숲길 인근',description:'산책하다 잠시 쉬어가는 동네의 작은 정원. 창가 자리와 테라스에서 달콤한 시간을 보내세요.',hours:'10:00–21:00',open:10,close:21,tags:['테라스','테이크아웃','픽업 존'],image:'./images/garden.jpg',lat:37.5624,lng:126.9228},
 {id:'pangyo',name:'판교 데일리',english:'Pangyo Daily',district:'경기 성남시',address:'경기 성남시 분당구 판교역로 · 판교역 인근',description:'출근길 커피 한 잔, 동료와 나누는 오후의 도넛. 바쁜 일상에서도 빠르게 들를 수 있는 동네의 데일리 스폿입니다.',hours:'08:00–20:00',open:8,close:20,tags:['주차 가능','단체 주문','픽업 존'],image:'./images/store.jpg',lat:37.3948,lng:127.1112}
];
export const won=(n:number)=>new Intl.NumberFormat('ko-KR').format(n)+'원';
export function seoulNow(){return new Date(Date.now()+9*3600000)}
export function pickupSlots(storeId:string,date:string){
 const s=stores.find(s=>s.id===storeId);if(!s)return [];
 const today=seoulNow().toISOString().slice(0,10);const now=seoulNow();
 return Array.from({length:(s.close-s.open)*2},(_,i)=>s.open*60+i*30).filter(m=>m<=s.close*60-30 && (date!==today || m>=now.getUTCHours()*60+now.getUTCMinutes()+20)).map(m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0'));
}
export function pickupDates(){return Array.from({length:7},(_,i)=>new Date(Date.now()+9*3600000+i*86400000).toISOString().slice(0,10))}
