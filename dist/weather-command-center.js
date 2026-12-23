const STYLE = `<style>
:host{display:block;width:100%;color:#fff}
ha-card{border:0;background:transparent;box-shadow:none;overflow:hidden}
.shell{min-height:720px;padding:22px;border-radius:28px;box-sizing:border-box;position:relative;overflow:hidden;background:linear-gradient(145deg,#16283d,#315b7d);font-family:Roboto,sans-serif}
.shell.bg{background-size:cover;background-position:center}
.shell.bg:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,20,35,.12),rgba(8,20,35,.74));pointer-events:none}
.z{position:relative;z-index:1}
.top{display:flex;justify-content:center;align-items:center;position:relative;text-align:center;min-height:58px}
.top-title .eyebrow{font-size:10px;letter-spacing:.18em;opacity:.72;font-weight:700}
.title{font-size:27px;font-weight:700;margin-top:4px}
.datetime{font-size:12px;opacity:.72;margin-top:5px}
.temp-line{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.pill{display:inline-flex;align-items:center;font-size:14px;letter-spacing:normal;line-height:1.3;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.13);color:#fff;padding:8px 13px;border-radius:999px;white-space:nowrap}
.hero-row{display:grid;grid-template-columns:minmax(0,1fr) 430px;gap:14px;align-items:stretch;margin-top:8px}
.hero{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;min-height:150px;padding:6px 8px 16px}
.hero-main{display:flex;align-items:center;gap:22px}
.icon{font-size:76px;line-height:1}
.temp{font-size:84px;line-height:.95;font-weight:300;letter-spacing:-.06em}
.temp small{font-size:33px;vertical-align:top;margin-left:5px;opacity:.75}
.feels{margin-top:8px;opacity:.72;font-size:14px}
.loc{align-self:flex-end;opacity:.72;font-size:13px}
.metrics,.station-grid,.days{display:grid;gap:9px}
.metrics{grid-template-columns:repeat(5,1fr);margin:10px 0 13px}
.metric,.panel,.station,.moon-panel{border-radius:17px;background:rgba(0,0,0,.14);border:1px solid rgba(255,255,255,.1);backdrop-filter:blur(12px)}
.metric{padding:14px 16px}
.metric span,.station-item span,.wstat span{display:block;font-size:10px;text-transform:uppercase;letter-spacing:.12em;opacity:.62;margin-bottom:6px}
.metric strong,.station-item strong,.wstat strong{font-size:17px;font-weight:600}
.grid{display:grid;grid-template-columns:1.25fr .75fr;gap:13px;margin-bottom:13px;align-items:stretch}
.panel{min-height:360px;height:360px;padding:14px 16px;box-sizing:border-box}
.ptitle{display:flex;justify-content:space-between;align-items:center;margin-bottom:9px}
.ptitle strong{font-size:11px;letter-spacing:.13em}
.sub{font-size:10px;opacity:.55}
.tabs{display:flex;gap:5px;overflow:auto;margin-bottom:8px}
.tab,.mapbtn{border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.13);color:#fff;cursor:pointer}
.tab{border-radius:8px;padding:5px 9px;font-size:9px;white-space:nowrap}
.tab.active{background:rgba(255,255,255,.2)}
.map{height:285px;border-radius:13px;overflow:hidden;background:#263747;position:relative}
.map img,.map iframe{width:100%;height:100%;display:block;border:0}
.empty{height:285px;border-radius:13px;background:rgba(0,0,0,.12);display:flex;align-items:center;justify-content:center;text-align:center;padding:20px;box-sizing:border-box;color:rgba(255,255,255,.68);font-size:12px}
.empty strong{display:block;color:#fff;margin-bottom:6px}
.controls{display:flex;align-items:center;gap:5px;margin-top:8px}
.mapbtn{border-radius:8px;width:30px;height:27px}
.link{margin-left:auto;color:rgba(255,255,255,.75);font-size:10px;text-decoration:none}
.wind{display:grid;grid-template-columns:1fr 1.2fr 1fr;gap:4px;align-items:center}
.wind-side{text-align:center;padding:6px 4px}
.wind-side span{display:block;font-size:9px;text-transform:uppercase;letter-spacing:.14em;opacity:.58;margin-bottom:7px}
.wind-side strong{display:block;font-size:22px;font-weight:600}
.wind-side small{display:block;font-size:12px;color:#ff9a52;margin-top:7px}
.windbox{height:145px;display:flex;align-items:center;justify-content:center;position:relative}
.windbox svg{width:145px;height:145px;overflow:visible}
.windbox text{fill:rgba(255,255,255,.62);font:700 9px Roboto,sans-serif}
.windbox .degree{fill:#fff;font:700 28px Roboto,sans-serif}
.windbox .compass-name{fill:#8bcf32;font:700 15px Roboto,sans-serif}
.ring{fill:none;stroke:rgba(255,255,255,.16)}
.tick{stroke:rgba(255,255,255,.28);stroke-width:1}
.major-tick{stroke:rgba(255,255,255,.45);stroke-width:2}
.axis{stroke:rgba(255,255,255,.1)}
.arrow{stroke:#fff;stroke-width:4;stroke-linecap:round;filter:drop-shadow(0 1px 2px rgba(0,0,0,.5))}
.head{fill:#fff}.center{fill:rgba(255,255,255,.18);stroke:rgba(255,255,255,.38)}
.read{text-align:center;font-size:11px;opacity:.72;margin-top:-5px}
.wstats{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:5px}
.wstat,.station-item{padding:11px;border-radius:13px;background:rgba(0,0,0,.1);border:1px solid rgba(255,255,255,.07)}
.station{margin-bottom:13px;padding:15px 16px}
.station-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:11px}
.station-head strong{font-size:11px;letter-spacing:.13em}
.station-head span{font-size:10px;opacity:.5}
.station-grid{grid-template-columns:repeat(6,minmax(0,1fr))}
.station-item strong{font-size:15px}
.station-item small{display:block;font-size:10px;opacity:.72;margin-top:5px;line-height:1.35}
.rain-risk{margin-top:9px;display:flex;gap:14px;align-items:center;flex-wrap:wrap;padding:11px 13px;border-radius:13px;background:rgba(0,0,0,.15);border:1px solid rgba(255,255,255,.08)}
.risk-title{font-size:10px;text-transform:uppercase;letter-spacing:.12em;opacity:.75}
.risk-level{font-size:17px;font-weight:700;min-width:84px}.risk-level[data-level="low"]{color:#9be47a}.risk-level[data-level="moderate"]{color:#ffd281}.risk-level[data-level="high"],.risk-level[data-level="raining"]{color:#ff9e85}
.risk-detail{flex:1 1 210px;font-size:11px;line-height:1.4;opacity:.82}
.days-title{margin:0 0 10px 3px}
.days{grid-template-columns:repeat(7,1fr)}
.day{text-align:center;padding:12px 7px;min-height:128px;border-radius:16px;background:rgba(0,0,0,.13);border:1px solid rgba(255,255,255,.09)}
.dayname{font-size:11px;font-weight:700;opacity:.75}
.dayicon{font-size:30px;margin:10px 0}.daytemp{font-size:14px}.daytemp i{opacity:.55;margin-left:4px;font-style:normal}.rain{margin-top:8px;font-size:10px;opacity:.62}
.foot{text-align:right;font-size:10px;opacity:.48;margin-top:14px}
.moon-panel{padding:14px 16px;border-radius:19px;box-sizing:border-box;overflow:hidden;min-height:150px}
.moon-panel:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 18% 20%,rgba(255,255,255,.1) 0 1px,transparent 2px),radial-gradient(circle at 70% 35%,rgba(255,255,255,.08) 0 1px,transparent 2px),radial-gradient(circle at 84% 75%,rgba(255,255,255,.09) 0 1px,transparent 2px);pointer-events:none}
.moon-head,.moon-body,.moon-stats{position:relative;z-index:1}
.moon-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}
.moon-title{font-size:10px;letter-spacing:.18em;opacity:.72;font-weight:700}
.moon-body{display:grid;grid-template-columns:82px 1fr;gap:12px;align-items:center}
.moon-orb{width:78px;height:78px;overflow:hidden;border-radius:50%;position:relative;background:radial-gradient(circle at 35% 32%,#aaa 0,#777 45%,#484848 68%,#242424 100%);box-shadow:0 0 20px rgba(255,255,255,.08),inset -10px -8px 18px rgba(0,0,0,.5)}
.moon-orb:before{content:"";position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 28% 25%,rgba(30,30,30,.38) 0 7px,transparent 8px),radial-gradient(circle at 65% 31%,rgba(20,20,20,.3) 0 9px,transparent 10px),radial-gradient(circle at 48% 63%,rgba(20,20,20,.35) 0 12px,transparent 13px),radial-gradient(circle at 74% 72%,rgba(25,25,25,.28) 0 6px,transparent 7px)}
.moon-name{font-size:20px;font-weight:600;margin-bottom:2px}
.moon-detail{display:grid;gap:0}
.moon-row{display:flex;justify-content:space-between;gap:15px;padding:3px 0;border-bottom:1px solid rgba(255,255,255,.13);font-size:11px}
.moon-row span{opacity:.7}.moon-row strong{font-weight:600}
.moon-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:6px}
.moon-stat{padding:6px 8px;border-radius:9px;background:rgba(0,0,0,.12);border:1px solid rgba(255,255,255,.06)}
.moon-stat span{display:block;font-size:8px;text-transform:uppercase;letter-spacing:.1em;opacity:.58;margin-bottom:3px}
.moon-stat strong{font-size:11px;font-weight:600}
@media(max-width:1050px){.hero-row{grid-template-columns:1fr}.moon-panel{min-height:150px}.grid{grid-template-columns:1fr}.metrics{grid-template-columns:repeat(3,1fr)}.station-grid{grid-template-columns:repeat(3,1fr)}}
@media(max-width:700px){.shell{padding:17px}.pill{font-size:12px;padding:6px 10px}.top{flex-direction:column}.hero-main{gap:12px;max-width:100%}.temp-line{gap:8px}.hero{min-height:150px;align-items:flex-start;flex-direction:column}.icon{font-size:58px}.temp{font-size:62px}.metrics,.station-grid{grid-template-columns:repeat(2,1fr)}.wind{grid-template-columns:1fr}.windbox{height:205px}.days{grid-template-columns:repeat(2,1fr)}.moon-body{grid-template-columns:82px 1fr}}
</style>`;

const RV='https://api.rainviewer.com/public/weather-maps.json';
const CDN='https://cdn.jsdelivr.net/gh/louisjferreira/weather-command-center@main/backgrounds/';
const BG={sunny:CDN+'sunny.jpg',partlycloudy:CDN+'partly_cloudy.jpg',cloudy:CDN+'cloudy.jpg',foggy:CDN+'foggy.jpg',misty:CDN+'misty.jpg',rainy:CDN+'rainy.jpg',stormy:CDN+'stormy.jpg',snowy:CDN+'snowy.jpg',night_sunny:CDN+'night_sunny.jpg',night_partlycloudy:CDN+'night_partly_cloudy.jpg',night_cloudy:CDN+'night_cloudy.jpg',night_foggy:CDN+'night_foggy.jpg',night_misty:CDN+'night_misty.jpg',night_rainy:CDN+'night_rainy.jpg',night_stormy:CDN+'night_stormy.jpg',night_snowy:CDN+'night_snowy.jpg'};

class WeatherCommandCenter extends HTMLElement{
 constructor(){super();this.root=this.attachShadow({mode:'open'});this.clockTimer=null;this.rainHistory=null;this.historyBusy=false;this.historyRequestedAt=0}
 static getStubConfig(){return{type:'custom:weather-command-center',weather_entity:'weather.home',name:'Home Weather'}}
 setConfig(c){if(!c||typeof c!=='object')throw Error('Invalid configuration');const w=c.wittboy||{},m=c.weather_map||{};this.c={weather_entity:c.weather_entity||c.entity||'weather.home',name:c.name||'Weather',temperature_entity:c.temperature_entity||w.temperature||'sensor.gw2000b_outdoor_temperature',humidity_entity:c.humidity_entity||w.humidity||'sensor.gw2000b_humidity',pressure_entity:c.pressure_entity||w.pressure||'sensor.gw2000b_relative_pressure',wind_speed_entity:c.wind_speed_entity||w.wind_speed||'sensor.gw2000b_wind_speed',wind_direction_entity:c.wind_direction_entity||w.wind_direction||'sensor.gw2000b_wind_direction',wind_gust_entity:c.wind_gust_entity||w.wind_gust||'sensor.gw2000b_wind_gust',uv_entity:c.uv_entity||w.uv||'sensor.gw2000b_uv_index',dew_point_entity:c.dew_point_entity||w.dew_point||'sensor.gw2000b_dewpoint',feels_like_entity:c.feels_like_entity||w.feels_like||'sensor.gw2000b_feels_like_temperature',rain_rate_entity:c.rain_rate_entity||w.rain_rate||'sensor.gw2000b_rain_rate_piezo',rain_24h_entity:c.rain_24h_entity||w.rain_24h||'sensor.gw2000b_24h_rain_piezo',rain_season_entity:c.rain_season_entity||w.rain_season||'',absolute_pressure_entity:c.absolute_pressure_entity||w.absolute_pressure||'',rain_state_entity:c.rain_state_entity||w.rain_state||'',solar_entity:c.solar_entity||w.solar||'sensor.gw2000b_solar_radiation',location:c.location||'',station_name:c.station_name||'Local Weather Station',forecast_days:Math.min(7,Math.max(1,Number(c.forecast_days||7))),background_urls:c.background_urls||{},auto_discover:w.auto_discover!==false,windy_zoom:Number(m.windy_zoom||c.windy_zoom||7),sat24_url:m.sat24_url||c.sat24_url||'https://www.sat24.com/en-gb/country/zw',wundermap_url:m.wundermap_url||c.wundermap_url||''};this.map='windy';this.h=null;this.f=[];this.dis={};this.radar=null;this.radarIndex=-1;this.radarZoom=6;this.rendered=false;this.forecastBusy=false;this.radarBusy=false;this.mapFrame=null;this.mapFrameSrc='';this.rainHistory=null;this.historyBusy=false;this.historyRequestedAt=0}
 set hass(h){this.h=h;if(!this.rendered){this.render();this.rendered=true;this.updateMoonPanel();this.loadForecast();this.loadRadar();this.startClock()}else{this.update();this.updateMoonPanel()}this.loadRainHistory()}
 disconnectedCallback(){if(this.clockTimer)clearInterval(this.clockTimer)}
 getCardSize(){return 10}
 s(id){return id&&this.h?.states?.[id]}
 v(id,d='—'){const s=this.s(id);return s&&!['unknown','unavailable'].includes(s.state)?s.state:d}
 n(id){const n=Number(this.v(id,NaN));return Number.isFinite(n)?n:null}
 unit(id,d=''){return this.s(id)?.attributes?.unit_of_measurement||d}
 e(exp,ps){if(exp&&this.s(exp)&&!['unknown','unavailable'].includes(this.s(exp).state))return exp;if(!this.c.auto_discover||!this.h?.states)return;const k=ps.join('|');if(this.dis[k]&&this.s(this.dis[k]))return this.dis[k];let best='',score=-1e9;for(const[id,s]of Object.entries(this.h.states)){const t=(id+' '+String(s.attributes?.friendly_name||'')).toLowerCase();if(!/(ecowitt|wittboy|gw[0-9]|wh90|ws90)/.test(t))continue;let z=0;ps.forEach((p,i)=>{if(t.includes(p.toLowerCase()))z+=100-i});if(z<=0)continue;if(!['unknown','unavailable'].includes(s.state))z+=10;if(z>score){score=z;best=id}}if(best)this.dis[k]=best;return best}
 moonInfo(){const now=new Date(),cycle=29.530588853,epoch=Date.UTC(2000,0,6,18,14,0),days=(now.getTime()-epoch)/86400000,age=((days%cycle)+cycle)%cycle,phase=age/cycle,illum=(1-Math.cos(2*Math.PI*phase))/2,names=['New Moon','Waxing Crescent','First Quarter','Waxing Gibbous','Full Moon','Waning Gibbous','Last Quarter','Waning Crescent'],idx=Math.round(phase*8)%8,next=phase<.5?'Full Moon':'New Moon',target=next==='Full Moon'?.5:0;let delta=((target-phase+1)%1)*cycle;if(delta<.01)delta=cycle;return{age,illum,phase,name:names[idx],next,daysToNext:delta<1?'Today':`${Math.round(delta)} days`,percent:Math.round(illum*100)}}
 updateMoonPanel(){if(!this.root)return;const el=this.root.querySelector('.moon-panel');if(!el)return;const m=this.moonInfo(),az=this.e(null,['moon azimuth','azimuth']);el.innerHTML=`<div class="moon-head"><div class="moon-title">MOON & ATMOSPHERE</div><div class="sub">LIVE ASTRONOMICAL DATA</div></div><div class="moon-body"><div class="moon-orb"></div><div><div class="moon-name">${m.name}</div><div class="moon-detail"><div class="moon-row"><span>Moon age</span><strong>${m.age.toFixed(1)} days</strong></div><div class="moon-row"><span>Illumination</span><strong>${m.percent}%</strong></div><div class="moon-row"><span>Azimuth</span><strong>${az?this.v(az)+'°':'—'}</strong></div></div></div></div><div class="moon-stats"><div class="moon-stat"><span>Phase</span><strong>${m.name}</strong></div><div class="moon-stat"><span>Illumination</span><strong>${m.percent}%</strong></div><div class="moon-stat"><span>Next ${m.next}</span><strong>~${m.daysToNext}</strong></div></div>`}
 ids(){return{t:this.e(this.c.temperature_entity,['outdoor temperature','outdoor temp','temperature_80bf']),hum:this.e(this.c.humidity_entity,['outdoor humidity','humidity_80bf']),p:this.e(this.c.pressure_entity,['relative pressure','pressure relative','pressure_relative']),ws:this.e(this.c.wind_speed_entity,['wind speed','wind_speed','0x0b_80bf']),wd:this.e(this.c.wind_direction_entity,['wind direction','wind_direction','0x0a_80bf']),wg:this.e(this.c.wind_gust_entity,['wind gust','wind_gust','gust','0x0c_80bf']),uv:this.e(this.c.uv_entity,['uv index','uv_index']),dew:this.e(this.c.dew_point_entity,['dew point','dewpoint']),feel:this.e(this.c.feels_like_entity,['feels like','feels_like']),rr:this.e(this.c.rain_rate_entity,['rain rate','rain_rate']),r24:this.e(this.c.rain_24h_entity,['24 hour rain','24h rain']),season:this.seasonEntity(),ap:this.absolutePressureEntity(),rainState:this.rainStateEntity(),solar:this.e(this.c.solar_entity,['solar radiation','solar_radiation'])}}

 // New station signals require a specific sensor type, never a generic best match.
 findStationEntity(exp,candidates,pattern,domain='sensor'){
  if(exp)return this.s(exp)?exp:null;
  for(const id of candidates)if(this.s(id))return id;
  if(!this.c.auto_discover)return null;
  const matches=Object.keys(this.h?.states||{}).filter(id=>id.startsWith(domain+'.')&&/(ecowitt|wittboy|gw[0-9]|ws90|wh90)/i.test(id)&&pattern.test(id));
  if(matches.length===1)return matches[0];
  const piezo=matches.filter(id=>/piezo/.test(id));return piezo.length===1?piezo[0]:null;
 }
 seasonEntity(){return this.findStationEntity(this.c.rain_season_entity,['sensor.gw2000b_yearly_rain_rate_piezo','sensor.ecowitt_yearly_rain_80bf'],/(?:yearly|annual|season)[_a-z]*rain|rain[_a-z]*(?:yearly|annual|season)/i)}
 absolutePressureEntity(){return this.findStationEntity(this.c.absolute_pressure_entity,['sensor.gw2000b_absolute_pressure','sensor.ecowitt_pressure_absolute'],/absolute[_a-z]*pressure|pressure[_a-z]*absolute/i)}
 rainStateEntity(){return this.findStationEntity(this.c.rain_state_entity,['binary_sensor.gw2000b_rain_state_piezo'],/rain_state|rain_detect/i,'binary_sensor')}
 isFresh(s,now=Date.now()){if(!s||['unknown','unavailable',''].includes(s.state))return false;const t=Date.parse(s.last_reported||s.last_updated||s.last_changed||'');return Number.isFinite(t)&&now-t<=90*60000&&now-t>=-5*60000}
 metricValue(value,unit,kind){
  if(value==null||String(value).trim()==='')return null;let n=Number(value);if(!Number.isFinite(n))return null;
  const u=String(unit||'').trim().toLowerCase();
  switch(kind){
   case 'temp': if(['°f','f'].includes(u))n=(n-32)*5/9;else if(!['°c','c'].includes(u))return null;return n>=-80&&n<=65?n:null;
   case 'pressure': if(u==='inhg')n*=33.8638866667;else if(u==='pa')n/=100;else if(u==='kpa')n*=10;else if(!['hpa','mbar','mb'].includes(u))return null;return n>=300&&n<=1100?n:null;
   case 'wind': if(u==='m/s')n*=3.6;else if(u==='mph')n*=1.609344;else if(['kn','kt','knots'].includes(u))n*=1.852;else if(!['km/h','kph'].includes(u))return null;break;
   case 'solar': if(!['w/m²','w/m2'].includes(u))return null;break;
   case 'rainRate': if(u==='in/h')n*=25.4;else if(u!=='mm/h')return null;break;
   case 'rainTotal': if(u==='in')n*=25.4;else if(u!=='mm')return null;break;
   case 'humidity': if(u!=='%'||n>100)return null;break;
   default:return null;
  }return n>=0?n:null;
 }
 readMeasurement(id,kind,fresh=true){const s=this.s(id);if(!s||(fresh&&!this.isFresh(s)))return null;return this.metricValue(s.state,s.attributes?.unit_of_measurement,kind)}
 historyPoints(rows,id,kind){const unit=this.unit(id);return (Array.isArray(rows)?rows:[]).map(x=>{const t=typeof x.lu==='number'?x.lu*1000:Date.parse(x.last_updated||x.last_changed||'');return {t,v:this.metricValue(x.s??x.state,unit,kind)}}).filter(x=>Number.isFinite(x.t)&&x.v!=null).sort((a,b)=>a.t-b.t)}
 historyValue(points,target){if(!points?.length)return null;let lo=0,hi=points.length;while(lo<hi){const mid=(lo+hi)>>1;if(points[mid].t<=target)lo=mid+1;else hi=mid}const q=points[lo-1];return q&&target-q.t<=90*60000?q.v:null}
 pressureAnomaly(points,current,now){
  if(current==null)return null;const old=this.historyValue(points,now-3*3600000);if(old==null)return null;
  const normal=[];for(let d=1;d<=3;d++){const end=now-d*86400000,a=this.historyValue(points,end-3*3600000),b=this.historyValue(points,end);if(a!=null&&b!=null&&Math.abs(b-a)<12)normal.push(b-a)}
  if(normal.length<2||Math.abs(current-old)>12)return null;normal.sort((a,b)=>a-b);const mid=normal.length>>1,baseline=normal.length%2?normal[mid]:(normal[mid-1]+normal[mid])/2;
  return current-old-baseline;
 }
 async loadRainHistory(){
  if(this.historyBusy||!this.h?.callWS||Date.now()-this.historyRequestedAt<15*60000)return;
  const i=this.ids(),config=this.c,now=Date.now(),pressure=i.ap,shortIds=[i.dew,i.solar,i.wg].filter(Boolean);
  const fetchHistory=(ids,ms)=>ids.length?this.h.callWS({type:'history/history_during_period',start_time:new Date(now-ms).toISOString(),end_time:new Date(now).toISOString(),entity_ids:[...new Set(ids)],include_start_time_state:true,significant_changes_only:false,minimal_response:true,no_attributes:true}).catch(()=>({})):Promise.resolve({});
  this.historyBusy=true;this.historyRequestedAt=now;
  try{
   const [long,short]=await Promise.all([fetchHistory(pressure?[pressure]:[],3*86400000+4*3600000),fetchHistory(shortIds,2*3600000)]);
   if(this.c!==config)return;
   this.rainHistory={at:now,pressureId:pressure,dewId:i.dew,solarId:i.solar,gustId:i.wg,pressure:this.historyPoints(long?.[pressure],pressure,'pressure'),dew:this.historyPoints(short?.[i.dew],i.dew,'temp'),solar:this.historyPoints(short?.[i.solar],i.solar,'solar'),gust:this.historyPoints(short?.[i.wg],i.wg,'wind')};
   this.updateRainRisk(this.ids());
  }catch(e){if(this.c===config){this.rainHistory=null;this.updateRainRisk(this.ids())}}finally{if(this.c===config)this.historyBusy=false}
 }
 estimateRainRisk(i,now=Date.now()){
  const rain=this.readMeasurement(i.rr,'rainRate'),rainState=this.s(i.rainState);
  if((this.isFresh(rainState,now)&&rainState.state==='on')||(rain!=null&&rain>0))return {level:'raining',label:'Rain detected',detail:'Observed at the station now; not a forecast probability.'};
  const temp=this.readMeasurement(i.t,'temp'),humidity=this.readMeasurement(i.hum,'humidity');let dew=this.readMeasurement(i.dew,'temp');
  if(dew==null&&temp!=null&&humidity!=null&&humidity>0){const g=Math.log(humidity/100)+17.62*temp/(243.12+temp);dew=243.12*g/(17.62-g)}
  if(temp==null||dew==null||humidity==null||dew>temp+1)return {level:'unknown',label:'Unavailable',detail:'Fresh temperature, humidity and dew point readings are required.'};
  const spread=Math.max(0,temp-dew);let score=0;const signals=[],cues=[];
  if(spread<=3){score+=2;signals.push('air near saturation')}else if(spread<=7){score++;signals.push('small dew-point gap')}
  if(dew>=15){score++;signals.push('moist air')}
  const h=this.rainHistory,usable=h&&now-h.at<35*60000;
  const ap=this.readMeasurement(i.ap,'pressure'),solar=this.readMeasurement(i.solar,'solar'),gust=this.readMeasurement(i.wg,'wind'),wind=this.readMeasurement(i.ws,'wind');
  const anomaly=usable&&h.pressureId===i.ap?this.pressureAnomaly(h.pressure,ap,now):null;
  if(anomaly!=null&&anomaly<=-1.2){score+=2;cues.push('pressure falling faster than usual')}
  const priorDew=usable&&h.dewId===i.dew?this.historyValue(h.dew,now-3600000):null;
  if(priorDew!=null&&dew-priorDew>=1.2){score++;cues.push('dew point rising')}
  const priorSolar=usable&&h.solarId===i.solar?this.historyValue(h.solar,now-30*60000):null;
  const elevation=Number(this.s('sun.sun')?.attributes?.elevation);
  if(elevation>15&&solar!=null&&priorSolar!=null&&priorSolar>=300&&solar<priorSolar*.55){score++;cues.push('sunlight dropping')}
  const priorGust=usable&&h.gustId===i.wg?this.historyValue(h.gust,now-30*60000):null;
  if(gust!=null&&wind!=null&&priorGust!=null&&gust-priorGust>=10&&gust-wind>=10){score++;cues.push('gusts increasing')}
  const high=score>=5&&cues.length>=2&&(spread<=7||dew>=15);
  const level=high?'high':score>=3?'moderate':'low';const reasons=[...signals,...cues];
  return {level,label:level[0].toUpperCase()+level.slice(1),detail:(reasons.length?reasons.slice(0,3).join(' · '):'No strong local indicators')+(anomaly==null?' · Limited pressure history':'')+' · Local estimate, not a measured probability'};
 }
 updateRainRisk(i){const el=this.root?.getElementById('rain-risk-level'),detail=this.root?.getElementById('rain-risk-detail');if(!el||!detail)return;const r=this.estimateRainRisk(i);el.textContent=r.label;el.dataset.level=r.level;detail.textContent=r.detail}

 icon(c){return({sunny:'☀️','clear-night':'🌙',partlycloudy:'⛅',cloudy:'☁️',rainy:'🌧️',pouring:'🌧️',lightning:'⛈️','lightning-rainy':'⛈️',snowy:'🌨️',windy:'💨','windy-variant':'🌬️',fog:'🌫️',mist:'🌫️'})[c]||'🌤️'}
 label(c){return c==='partlycloudy'?'Partly Cloudy':(c||'unknown').replace(/-/g,' ').replace(/\b\w/g,x=>x.toUpperCase())}
 bgType(c){const s=String(c||'').toLowerCase(),sun=this.h?.states?.['sun.sun']?.state,night=s==='clear-night'||sun==='below_horizon';let day='cloudy';if(s.includes('lightning'))day='stormy';else if(s.includes('snow'))day='snowy';else if(s.includes('fog'))day='foggy';else if(s.includes('mist'))day='misty';else if(s.includes('rain')||s==='pouring')day='rainy';else if(s==='sunny')day='sunny';else if(s==='partlycloudy')day='partlycloudy';return night?'night_'+day:day}
 bgUrl(c){const k=this.bgType(c);return this.c.background_urls?.[k]||BG[k]||BG.cloudy}
 temp(v,u){if(v==null||v==='—')return'—';const x=String(u||'°C').replace(/^°/,'');return String(v)+'°'+x}
 coords(){const a=Number(this.h?.config?.latitude),o=Number(this.h?.config?.longitude);return Number.isFinite(a)&&Number.isFinite(o)?{lat:a,lon:o}:{lat:-18.185,lon:31.5519}}
 windy(){const q=this.coords();return'https://www.windy.com/?'+q.lat.toFixed(4)+','+q.lon.toFixed(4)+','+Math.min(11,Math.max(3,this.c.windy_zoom))}
 wunder(){const q=this.coords();return this.c.wundermap_url||'https://www.wunderground.com/wundermap/?lat='+q.lat+'&lon='+q.lon+'&wxsn=1&zoom=8'}
 windyEmbed(){const q=this.coords(),z=Math.min(11,Math.max(3,this.c.windy_zoom));return'https://embed.windy.com/embed2.html?lat='+q.lat.toFixed(4)+'&lon='+q.lon.toFixed(4)+'&zoom='+z+'&level=surface&overlay=wind&menu=&message=true&marker=true&calendar=now&pressure=&type=map&location=coordinates&detail=&detailLat='+q.lat.toFixed(4)+'&detailLon='+q.lon.toFixed(4)+'&metricWind=km%2Fh&metricTemp=%C2%B0C'}
 startClock(){if(this.clockTimer)clearInterval(this.clockTimer);this.clockTimer=setInterval(()=>this.updateClock(),30000);this.updateClock()}
 updateClock(){const el=this.root?.getElementById('datetime');if(!el)return;el.textContent=new Intl.DateTimeFormat(undefined,{weekday:'long',day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'}).format(new Date())}
 setMap(p){if(this.map===p)return;this.map=p;this.updateMap()}
 async loadForecast(){if(this.forecastBusy||!this.h?.callWS)return;this.forecastBusy=true;try{const r=await this.h.callWS({type:'call_service',domain:'weather',service:'get_forecasts',service_data:{type:'daily'},target:{entity_id:this.c.weather_entity},return_response:true});this.f=r?.response?.[this.c.weather_entity]?.forecast||r?.[this.c.weather_entity]?.forecast||[];this.updateForecast()}catch(e){}this.forecastBusy=false}
 async loadRadar(){if(this.radarBusy)return;this.radarBusy=true;try{const r=await fetch(RV,{cache:'no-store'}),d=await r.json(),p=d?.radar?.past||[];this.radar=p.length?{host:d.host,frames:p}:null;if(p.length)this.radarIndex=p.length-1;this.updateMap()}catch(e){this.radar=null;this.updateMap()}this.radarBusy=false}
 radarUrl(){if(!this.radar||this.radarIndex<0)return'';const q=this.coords(),f=this.radar.frames[this.radarIndex];return this.radar.host+f.path+'/512/'+this.radarZoom+'/'+q.lat.toFixed(4)+'/'+q.lon.toFixed(4)+'/2/1_0.png'}
 createMapFrame(type){const host=this.root?.querySelector('.maphost');if(!host)return;const url=type==='windy'?this.windyEmbed():type==='wundermap'?this.wunder():this.c.sat24_url,name={windy:'Windy',wundermap:'WunderMap',sat24:'SAT24'}[type]||'Weather Map';host.replaceChildren();const wrap=document.createElement('div');wrap.className='map';const iframe=document.createElement('iframe');iframe.src=url;iframe.title=name;iframe.loading='lazy';iframe.referrerPolicy='no-referrer-when-downgrade';wrap.appendChild(iframe);host.appendChild(wrap);this.mapFrame=iframe;this.mapFrameSrc=url}
 updateMap(){const root=this.root;if(!root)return;const el=root.querySelector('.maphost');if(!el)return;const controls=root.querySelector('.controls');if(controls)controls.style.display=this.map==='radar'?'flex':'none';root.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b.dataset.map===this.map));const link=root.querySelector('.maplink');if(this.map==='radar'){this.mapFrame=null;this.mapFrameSrc='';const u=this.radarUrl();el.innerHTML=u?'<div class="map"><img src="'+u+'" alt="Rain radar"></div>':'<div class="empty"><div><strong>Radar unavailable</strong>RainViewer has not returned radar coverage for this location.</div></div>';if(link){link.href='https://www.rainviewer.com/';link.textContent='RainViewer'}}else{const url=this.map==='windy'?this.windyEmbed():this.map==='wundermap'?this.wunder():this.c.sat24_url;if(!this.mapFrame||this.mapFrameSrc!==url)this.createMapFrame(this.map);if(link){link.href=this.map==='windy'?this.windy():url;link.textContent='Open '+({windy:'Windy',wundermap:'WunderMap',sat24:'SAT24'}[this.map]||'map')}}}
 render(){const root=this.root;if(!root)return;const st=this.h?.states?.[this.c.weather_entity],a=st?.attributes||{},i=this.ids(),cond=st?.state||'partlycloudy',u=this.unit(i.t,a.temperature_unit||'°C'),bg=this.bgUrl(cond);root.innerHTML=STYLE+`<ha-card><div class="shell bg" data-bg="${bg}" style="background-image:url('${bg}')"><div class="z top"><div class="top-title"><div class="eyebrow">WEATHER COMMAND CENTER</div><div class="title">${this.c.name}</div><div class="datetime" id="datetime"></div></div></div><div class="z hero-row"><div class="hero"><div class="hero-main"><div class="icon" id="heroicon"></div><div><div class="temp-line"><div class="temp"><span id="temp">—</span><small>°${u.replace(/^°/,'')}</small></div><div class="pill" id="condition"></div></div><div class="feels" id="feels">Feels like —</div></div></div><div class="loc">${this.c.location||this.h?.config?.location_name||'Home'}</div></div><section class="moon-panel" id="moon-panel"></section></div><div class="z metrics"><div class="metric"><span>Humidity</span><strong id="hum">—</strong></div><div class="metric"><span>Pressure</span><strong id="press">—</strong></div><div class="metric"><span>Wind</span><strong id="wind">—</strong></div><div class="metric"><span>Direction</span><strong id="dir">—</strong></div><div class="metric"><span>UV Index</span><strong id="uv">—</strong></div></div><div class="z grid"><section class="panel"><div class="ptitle"><strong>WEATHER MAP</strong><span class="sub">LIVE WIND / RADAR</span></div><div class="tabs"><button class="tab" data-map="radar">RADAR</button><button class="tab active" data-map="windy">WINDY</button></div><div class="maphost"></div><div class="controls"><button class="mapbtn" data-act="prev">‹</button><button class="mapbtn" data-act="next">›</button><button class="mapbtn" data-act="zoomout">−</button><button class="mapbtn" data-act="zoomin">+</button><a class="link maplink" target="_blank" rel="noopener">RainViewer</a></div></section><section class="panel"><div class="ptitle"><strong>WIND & ATMOSPHERE</strong><span class="sub">LIVE OBSERVATION</span></div><div class="wind"><div class="wind-side"><span>Wind</span><strong id="windbig">—</strong><small>Current</small></div><div><div class="windbox" id="rose"></div><div class="read" id="windread">—</div></div><div class="wind-side"><span>Gust</span><strong id="gustbig">—</strong><small>Current</small></div></div><div class="wstats"><div class="wstat"><span>Pressure</span><strong id="wpress">—</strong></div><div class="wstat"><span>Direction</span><strong id="wdir">—</strong></div><div class="wstat"><span>Wind Chill</span><strong id="wchill">—</strong></div><div class="wstat"><span>Wind Source</span><strong id="wsource">—</strong></div></div></section></div><section class="z station"><div class="station-head"><strong>LOCAL WEATHER STATION</strong><span>${this.c.station_name}</span></div><div class="station-grid"><div class="station-item"><span>Dew Point</span><strong id="dew">—</strong></div><div class="station-item"><span>Rain Rate</span><strong id="rr">—</strong></div><div class="station-item"><span>24H Rain</span><strong id="r24">—</strong></div><div class="station-item"><span>Season Rainfall</span><strong id="season-rain">—</strong><small>Ecowitt rain-year total</small></div><div class="station-item"><span>Wind Gust</span><strong id="sgust">—</strong></div><div class="station-item"><span>Solar</span><strong id="solar">—</strong></div></div><div class="rain-risk"><span class="risk-title">Local rain risk · next 1–3 hours</span><strong id="rain-risk-level" class="risk-level">—</strong><span id="rain-risk-detail" class="risk-detail">Checking local station conditions…</span></div></section><section class="z"><div class="section-title days-title">${this.c.forecast_days}-DAY FORECAST</div><div class="days" id="days"></div></section><div class="z foot">Weather data from Home Assistant / configured station</div></div></ha-card>`;root.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>this.setMap(b.dataset.map)));root.querySelectorAll('.mapbtn').forEach(b=>b.addEventListener('click',()=>{const a=b.dataset.act;if(a==='prev'&&this.radarIndex>0)this.radarIndex--;if(a==='next'&&this.radar?.frames&&this.radarIndex<this.radar.frames.length-1)this.radarIndex++;if(a==='zoomout')this.radarZoom=Math.max(3,this.radarZoom-1);if(a==='zoomin')this.radarZoom=Math.min(10,this.radarZoom+1);this.updateMap()}));this.updateMap();this.update();this.updateForecast()}
 update(){if(!this.h||!this.root)return;const root=this.root,s=this.h.states?.[this.c.weather_entity],a=s?.attributes||{},i=this.ids(),cond=s?.state||'partlycloudy',u=this.unit(i.t,a.temperature_unit||'°C'),set=(id,x)=>{const e=root.getElementById(id);if(e)e.textContent=x};set('heroicon',this.icon(cond));set('condition',this.label(cond));set('temp',this.v(i.t));set('feels','Feels like '+this.temp(this.v(i.feel),this.unit(i.feel,u)));set('hum',this.v(i.hum)+'%');set('press',this.v(i.p)+' '+this.unit(i.p,'hPa'));const windUnit=this.unit(i.ws,'km/h'),gustUnit=this.unit(i.wg,windUnit),windVal=this.v(i.ws),gustVal=this.v(i.wg);set('wind',windVal+' '+windUnit);const deg=this.n(i.wd),sourceCompass=deg==null?'—':['N','NE','E','SE','S','SW','W','NW'][Math.round(deg/45)%8],travelDeg=deg==null?null:(deg+180)%360,compass=travelDeg==null?'—':['N','NE','E','SE','S','SW','W','NW'][Math.round(travelDeg/45)%8];set('dir',travelDeg==null?'—':Math.round(travelDeg)+'°');set('uv',this.v(i.uv,'0'));set('windbig',windVal+' '+windUnit);set('gustbig',gustVal+' '+gustUnit);set('wpress',this.v(i.p)+' '+this.unit(i.p,'hPa'));set('wdir',compass);set('wsource',sourceCompass==='—'?'—':'FROM '+sourceCompass);const wc=this.e(null,['windchill','wind chill']);set('wchill',this.temp(this.v(wc),this.unit(wc,'°C')));set('windread',travelDeg==null?'—':Math.round(travelDeg)+'° · '+windVal+' '+windUnit);set('dew',this.temp(this.v(i.dew),this.unit(i.dew,u)));set('rr',this.v(i.rr)+' '+this.unit(i.rr,'mm/h'));set('r24',this.v(i.r24)+' '+this.unit(i.r24,'mm'));const season=this.readMeasurement(i.season,'rainTotal',false);set('season-rain',season==null?'Unavailable':season.toFixed(1)+' mm');this.updateRainRisk(i);set('sgust',gustVal+' '+gustUnit);set('solar',this.v(i.solar)+' '+this.unit(i.solar,'W/m²'));const rose=root.getElementById('rose');if(rose){const d=travelDeg==null?0:((travelDeg%360)+360)%360,r=78,cx=110,cy=110,rad=d*Math.PI/180,x=cx+r*Math.sin(rad),y=cy-r*Math.cos(rad),vx=Math.sin(rad),vy=-Math.cos(rad),px=Math.cos(rad),py=Math.sin(rad),baseX=x-13*vx,baseY=y-13*vy,hx=7*px,hy=7*py;let ticks='';for(let k=0;k<36;k++){const aa=k*10*Math.PI/180,major=k%3===0,ri=major?83:87,ro=major?94:92,x1=cx+ri*Math.sin(aa),y1=cy-ri*Math.cos(aa),x2=cx+ro*Math.sin(aa),y2=cy-ro*Math.cos(aa);ticks+='<line class="'+(major?'major-tick':'tick')+'" x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'"/>'}rose.innerHTML=`<svg viewBox="0 0 220 220" aria-label="Wind direction"><circle class="ring" cx="110" cy="110" r="87"/><circle class="ring" cx="110" cy="110" r="63"/><circle class="ring" cx="110" cy="110" r="39"/>${ticks}<line class="axis" x1="20" y1="110" x2="200" y2="110"/><line class="axis" x1="110" y1="20" x2="110" y2="200"/><text x="106" y="13">N</text><text x="205" y="114">E</text><text x="106" y="216">S</text><text x="5" y="114">W</text><line class="arrow" x1="110" y1="110" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/><polygon class="head" points="${x.toFixed(1)},${y.toFixed(1)} ${(baseX-hx).toFixed(1)},${(baseY-hy).toFixed(1)} ${(baseX+hx).toFixed(1)},${(baseY+hy).toFixed(1)}"/><circle class="center" cx="110" cy="110" r="5"/><text class="degree" x="110" y="105" text-anchor="middle">${travelDeg==null?'—':Math.round(travelDeg)+'°'}</text><text class="compass-name" x="110" y="126" text-anchor="middle">${compass}</text></svg>`}const shell=root.querySelector('.shell'),bg=this.bgUrl(cond);if(shell&&shell.dataset.bg!==bg){shell.style.backgroundImage="url('"+bg+"')";shell.dataset.bg=bg}}
 updateForecast(){const el=this.root?.getElementById('days');if(!el)return;el.innerHTML=this.f.slice(0,this.c.forecast_days).map(x=>{const d=x.datetime||x.date,max=x.temperature??x.temperature_high??'—',min=x.templow??x.temperature_low??'—';return'<div class="day"><div class="dayname">'+(d?new Intl.DateTimeFormat(undefined,{weekday:'short'}).format(new Date(d)):'—')+'</div><div class="dayicon">'+this.icon(x.condition)+'</div><div class="daytemp">'+max+'° <i>'+min+'°</i></div><div class="rain">'+(Number.isFinite(x.precipitation_probability)&&x.precipitation_probability>=0&&x.precipitation_probability<=100?x.precipitation_probability+'% rain':'Chance unavailable')+'</div></div>'}).join('')}
}
if(!customElements.get('weather-command-center'))customElements.define('weather-command-center',WeatherCommandCenter);