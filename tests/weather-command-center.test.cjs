const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const source = fs.readFileSync('src/weather-command-center.js','utf8');
const dist = fs.readFileSync('dist/weather-command-center.js','utf8');
const Card = new Function('HTMLElement','customElements',source+'\nreturn WeatherCommandCenter;')(class {attachShadow(){return {}}},{get:()=>true,define:()=>{}});
function fixture(){
 const card=new Card();card.setConfig({weather_entity:'weather.forecast_home'});
 const now=Date.now(),stamp=new Date(now).toISOString(),states={};
 const put=(id,v,u)=>states[id]={state:String(v),attributes:{unit_of_measurement:u},last_updated:stamp};
 const prefix='sensor.gw2000b_';
 for(const [id,v,u] of [['outdoor_temperature',27.9,'°C'],['humidity',52,'%'],['dewpoint',17.2,'°C'],['rain_rate_piezo',0,'mm/h'],['yearly_rain_rate_piezo',286.5,'mm'],['absolute_pressure',837.8,'hPa'],['solar_radiation',676,'W/m²'],['wind_speed',2.2,'km/h'],['wind_gust',10.8,'km/h']])put(prefix+id,v,u);
 states['sun.sun']={state:'above_horizon',attributes:{elevation:58},last_updated:stamp};
 states['weather.forecast_home']={state:'partlycloudy',attributes:{temperature_unit:'°C'}};
 card.h={states};return {card,now,put,i:card.ids()};
}
test('distribution equals built source',()=>assert.equal(dist,source));
test('seasonal counter uses piezo annual sensor and its unit',()=>{const {card,i}=fixture();assert.equal(i.season,'sensor.gw2000b_yearly_rain_rate_piezo');assert.equal(card.readMeasurement(i.season,'rainTotal',false),286.5);assert.equal(card.metricValue(1,'in','rainTotal'),25.4);assert.equal(card.metricValue(2,'km/h','rainTotal'),null)});
test('nonmatching sensors are not used as seasonal rain',()=>{const {card,i}=fixture();delete card.h.states[i.season];assert.equal(card.seasonEntity(),null)});
test('normal drier conditions are low risk',()=>{const {card,i}=fixture();assert.equal(card.estimateRainRisk(i).label,'Low')});
test('pressure anomaly adjusts for previous days at same time',()=>{const {card,now}=fixture();const p=[];for(let d=1;d<=3;d++){p.push({t:now-d*86400000-10800000,v:839},{t:now-d*86400000,v:837.8})}p.push({t:now-10800000,v:839});p.sort((a,b)=>a.t-b.t);assert.ok(Math.abs(card.pressureAnomaly(p,837.8,now))<1e-6);assert.ok(Math.abs(card.pressureAnomaly(p,835.8,now)+2)<1e-6);assert.equal(card.pressureAnomaly([{t:now-10800000,v:839}],837.8,now),null)});
test('high risk requires moisture and several supporting cues',()=>{const {card,i,now,put}=fixture();const p=[];for(let d=1;d<=3;d++){p.push({t:now-d*86400000-10800000,v:839},{t:now-d*86400000,v:837.8})}p.push({t:now-10800000,v:839});p.sort((a,b)=>a.t-b.t);card.rainHistory={at:now,pressureId:i.ap,dewId:i.dew,solarId:i.solar,gustId:i.wg,pressure:p,dew:[{t:now-3600000,v:17.1}],solar:[{t:now-1800000,v:710}],gust:[{t:now-1800000,v:10}]};put(i.t,22,'°C');put(i.hum,90,'%');put(i.dew,20.3,'°C');put(i.ap,835.8,'hPa');put(i.solar,120,'W/m²');put(i.wg,30,'km/h');assert.equal(card.estimateRainRisk(i).label,'High')});
test('active rainfall is an observation not a probability',()=>{const {card,i,put}=fixture();put(i.rr,1.2,'mm/h');assert.equal(card.estimateRainRisk(i).label,'Rain detected')});
test('missing or stale core input is unavailable',()=>{const {card,i,put}=fixture();put(i.t,'unavailable','°C');assert.equal(card.estimateRainRisk(i).label,'Unavailable')});
test('compressed history state timestamps and unknown values',()=>{const {card,i,now}=fixture();const r=card.historyPoints([{s:'837.1',lu:(now-3600000)/1000},{s:'unknown',lu:now/1000}],i.ap,'pressure');assert.equal(r.length,1);assert.equal(r[0].v,837.1);assert.equal(card.historyValue(r,now-3600000),837.1)});
test('card markup positions condition beside temperature',()=>{const {card}=fixture();card.updateMap=()=>{};card.update=()=>{};card.updateForecast=()=>{};card.root={innerHTML:'',querySelectorAll:()=>[]};card.render();const html=card.root.innerHTML;assert.ok(html.indexOf('id="temp"')<html.indexOf('id="condition"'));assert.ok(html.indexOf('id="condition"')<html.indexOf('id="feels"'));assert.ok(html.includes('id="season-rain"'));assert.ok(html.includes('id="rain-risk-level"'));assert.equal(card.label('partlycloudy'),'Partly Cloudy')});
test('forecast labels preserve real zero and distinguish missing probability',()=>{const {card}=fixture();const el={innerHTML:''};card.root={getElementById:()=>el};card.f=[{}, {precipitation_probability:null},{precipitation_probability:0},{precipitation_probability:35}];card.updateForecast();assert.deepEqual([...el.innerHTML.matchAll(/<div class="rain">([^<]+)<\/div>/g)].map(x=>x[1]),['Chance unavailable','Chance unavailable','0% rain','35% rain'])});
test('history request uses only pressure and station trend entities',async()=>{const {card,i,now}=fixture();const queries=[];card.h.callWS=async q=>{queries.push(q);return {}};card.updateRainRisk=()=>{};await card.loadRainHistory();assert.equal(queries.length,2);assert.deepEqual(queries[0].entity_ids,[i.ap]);assert.deepEqual(queries[1].entity_ids,[i.dew,i.solar,i.wg]);assert.equal(card.historyBusy,false);assert.ok(card.rainHistory.at>=now);await card.loadRainHistory();assert.equal(queries.length,2)});
