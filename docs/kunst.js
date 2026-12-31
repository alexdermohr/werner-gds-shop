// Original vector studies. The view and print simulation share the same paths.
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const disc=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const line=(d,col,w)=>'<path d="'+d+'" stroke="'+col+'" fill="none" stroke-width="'+w+'"/>'
const path=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>'
const milk='#ffedcd',ink='#201853',sun='#ff4a20',blue='#1638d9',night='#162b37'
const paint=[
 [sun,disc(139,167,64,milk)+repeat(18,i=>line('M-80 '+(725-i*16)+' Q'+(146+i*5)+' '+(34+i*24)+' 362 '+(136+i*17)+' T820 '+(120+i*27),ink,10))],
 ['#ffda46',repeat(10,i=>'<ellipse transform="rotate('+36*i+' 300 300)" cx="300" cy="168" rx="54" ry="127" fill="#17191a"/>')+disc(300,300,20,sun)],
 ['#cfbcf8',path('M0 0H600A300 273 0 0 1 0 0M0 600H600A300 288 0 0 0 0 600',blue)+disc(300,285,58,'#fc542f')],
 ['#edc3a2',disc(392,188,104,'#d33e24')+path('M-50 330Q130 198 308 282T680 274V680H-50Z','#985741')+path('M-50 486Q140 300 385 370T680 330V670H-50Z','#272e3d')+path('M-50 517Q216 526 315 441T660 411V620H-50Z','#bc6739')],
 ['#ece8d9',disc(447,146,78,'#f55222')+repeat(32,i=>line('M-70 '+(181+17*i)+' C130 '+(16*i)+' 330 '+(620+14*i)+' 680 '+(185+15*i),'#184774',9))],
 ['#162f39',disc(300,283,181,'#e99750')+path('M0 291H600V620H0Z','#162f39')+repeat(23,i=>line('M'+(120+i*6+Math.sin(i*1.72)*20)+' '+(299+i*10)+'h'+(370-i*14),i%2?'#e09873':'#eeab54',5))],
 ['#efcebb',repeat(10,i=>line('M'+(24+27*i)+' 650V310a'+(276-27*i)+' '+(276-27*i)+' 0 0 1 '+(552-54*i)+' 0V650',i%2?'#b04728':'#f78446',18))],
 [night,repeat(15,i=>'<ellipse cx="300" cy="300" rx="252" ry="109" fill="none" stroke="#bcebe7" stroke-width="3" transform="rotate('+12*i+' 300 300)"/>')+disc(300,300,77,'#ffa453')],
 ['#f3eade',path('M101 76Q284 -22 344 138T163 262T101 76','#cf5138')+path('M410 125Q588 74 562 241T367 256Z','#283844')+path('M52 401Q140 218 310 353T272 562Q-8 565 52 401','#788b75')+disc(474,440,92,'#ffb34a')],
 ['#f38984',repeat(17,i=>'<path transform="rotate('+i*9+' 300 500)" d="M300 500L-133 434L-112 347Z" fill="'+(i%2?'#b72727':'#2e1645')+'"/>')+disc(300,500,40,milk)],
 ['#a0bfb9',disc(204,166,91,milk)+repeat(5,i=>path('M0 '+(245+i*57)+' 600 '+(106+i*98)+' V680H0Z',['#7b9482','#66765c','#334e48','#c88549','#273941'][i]))],
 ['#1a184a',disc(305,277,197,'#bfbcff')+disc(384,210,171,'#1a184a')+repeat(16,i=>disc(30+(i*153.6)%548,25+(i*79)%548,2+i%4,milk))+disc(394,308,34,sun)]
]
export function art(i,wide=1,overlay=''){
 const [bg,shapes]=paint[i]||paint[0]
 const mode=wide>.8?'xMidYMid slice':'none'
 return '<svg class="art" viewBox="0 0 600 600" preserveAspectRatio="'+mode+'" aria-hidden="true"><rect width="600" height="600" fill="'+bg+'"/>'+shapes+overlay+'</svg>'
}
