import {products,pickupDates,pickupSlots} from './data';
export function enableLocalOrders(){
 const original=window.fetch.bind(window);
 window.fetch=async(input:RequestInfo|URL,init?:RequestInit):Promise<Response>=>{
  if(typeof input!=='string'||input!=='/api/orders')return original(input,init);
  try{
   const orders=JSON.parse(localStorage.getItem('dd-demo-orders')||'[]');
   if(init?.method!=='POST')return Response.json({orders:orders.slice().reverse()});
   const data=JSON.parse(init.body as string);
   if(!pickupDates().includes(data.date)||!pickupSlots(data.storeId,data.date).includes(data.time))throw Error('매장과 픽업 시간을 다시 선택해 주세요.');
   const duplicate=orders.find((o:any)=>o.requestKey===data.requestKey);if(duplicate)return Response.json({order:duplicate});
   let count=0;const seen=new Set();
   const items=data.items.map((line:any)=>{const p=products.find(p=>p.id===line.id);if(!p||!Number.isInteger(line.quantity)||line.quantity<1||line.quantity>30)throw Error('상품과 수량을 확인해 주세요.');if(p.category==='커피 & 음료'&&!['ICE','HOT'].includes(line.option))throw Error('커피 옵션을 확인해 주세요.');const key=line.id+line.option;if(seen.has(key))throw Error('중복된 상품을 확인해 주세요.');seen.add(key);count+=line.quantity;return {id:p.id,name:p.name,price:p.price,quantity:line.quantity,option:line.option}});
   if(count>30||!count)throw Error('한 번에 최대 30개까지 주문할 수 있습니다.');
   const eligible=items.some((l:any)=>products.find(p=>p.id===l.id)!.image<6)&&items.some((l:any)=>products.find(p=>p.id===l.id)!.category==='커피 & 음료');
   const discount=data.coupon==='SWEET1000'&&eligible?1000:0;
   const order={id:'DD-'+crypto.randomUUID().slice(0,8).toUpperCase(),requestKey:data.requestKey,storeId:data.storeId,pickupAt:data.date+'T'+data.time+':00+09:00',items,customer:data.customer.trim(),total:items.reduce((n:number,l:any)=>n+l.price*l.quantity,0)-discount,discount,status:'demo_received',createdAt:new Date().toISOString()};
   if(!order.customer||order.customer.length>30)throw Error('픽업 이름을 확인해 주세요.');
   orders.push(order);localStorage.setItem('dd-demo-orders',JSON.stringify(orders));return Response.json({order},{status:201});
  }catch(e){return Response.json({error:e instanceof Error?e.message:'브라우저 저장소를 확인해 주세요.'},{status:400})}
 };
}
