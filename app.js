
(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var today=new Date().toLocaleDateString('en-CA');
$('#date').textContent=new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
var mem={};
function load(){try{var r=localStorage.getItem('settle');if(r){var d=JSON.parse(r);if(d&&d.day===today)return d}}catch(e){}return mem.d&&mem.d.day===today?mem.d:{day:today,done:{}}}
function save(d){mem.d=d;try{localStorage.setItem('settle',JSON.stringify(d))}catch(e){}}
var data=load();
var items={am:[
['sun','Go outside for daylight','15–20 minutes within an hour of waking. Cloud still counts.'],
['br','Breathe for 5 minutes','Ticks itself when you finish a session.'],
['eat','Eat breakfast with some carbohydrate','Your body reads under-eating as stress.']],
pm:[
['dim','Dim the lights and screens','Warm light only after sunset.'],
['bath','Warm bath or shower','1–2 hours before bed.'],
['rel','Slow music or muscle relaxation','Use the Relax tab.'],
['bed','Aim for your usual bedtime window','Regular beats perfect.']]};
function render(){['am','pm'].forEach(function(k){var box=$('#list-'+k);box.innerHTML='';items[k].forEach(function(it){
var l=document.createElement('label');l.className='item'+(data.done[it[0]]?' done':'');
var c=document.createElement('input');c.type='checkbox';c.checked=!!data.done[it[0]];
c.onchange=function(){data.done[it[0]]=c.checked;save(data);render()};
var s=document.createElement('span');s.innerHTML='<b></b><small></small>';s.firstChild.textContent=it[1];s.lastChild.textContent=it[2];
l.appendChild(c);l.appendChild(s);box.appendChild(l)})})}
render();

$$('nav button').forEach(function(b){b.onclick=function(){stopAll();$$('nav button').forEach(function(x){x.setAttribute('aria-selected',x===b)});
['today','breathe','relax'].forEach(function(t){$('#'+t).hidden=t!==b.dataset.tab})}});

var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function buzz(n){try{if(navigator.vibrate)navigator.vibrate(n)}catch(e){}}
var wl=null;
function lock(){try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(function(l){wl=l}).catch(function(){})}catch(e){}}
function unlock(){try{if(wl){wl.release();wl=null}}catch(e){}}

var modes={res:{note:'About 5.5 breaths a minute: in for 4½ seconds, out for 6½. The best-studied pattern for raising heart rate variability.',
ph:[['Breathe in',4.5,1,25],['Breathe out slowly',6.5,.55,0]]},
sigh:{note:'Two quick breaths in through the nose, then one long breath out through the mouth. Fast to settle, good for tense moments.',
ph:[['Breathe in',2,.82,25],['A little more',1,1,25],['Breathe out slowly',6,.55,0]]}};
var mode='res',mins=5,active=false,tm=null,tick=null,endAt=0,idx=0;
var orb=$('#orb'),cue=$('#cue'),left=$('#left'),go=$('#go');
$('#modeNote').textContent=modes[mode].note;
$$('#modes .chip').forEach(function(b){b.onclick=function(){if(active)return;mode=b.dataset.mode;$$('#modes .chip').forEach(function(x){x.setAttribute('aria-pressed',x===b)});$('#modeNote').textContent=modes[mode].note}});
$$('#mins .chip').forEach(function(b){b.onclick=function(){if(active)return;mins=+b.dataset.m;$$('#mins .chip').forEach(function(x){x.setAttribute('aria-pressed',x===b)})}});
function setOrb(s,secs){orb.style.transitionDuration=secs+'s';if(rm){orb.style.opacity=.35+s*.6}else{orb.style.transform='scale('+s+')'}}
function resetOrb(){orb.style.transitionDuration='0s';orb.style.transform='scale(.55)';orb.style.opacity=rm?.55:.9}
function step(){if(!active)return;var P=modes[mode].ph;
if(idx%P.length===0&&Date.now()>=endAt){return finish()}
var p=P[idx%P.length];cue.textContent=p[0];setOrb(p[2],p[1]);if(p[3])buzz(p[3]);
idx++;tm=setTimeout(step,p[1]*1000)}
function upd(){var s=Math.max(0,Math.round((endAt-Date.now())/1000));left.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+' left'}
function start(){active=true;idx=0;endAt=Date.now()+mins*60000;go.textContent='Stop';resetOrb();lock();upd();tick=setInterval(upd,1000);
setTimeout(function(){if(active)step()},60)}
function stopAll(){active=false;clearTimeout(tm);clearInterval(tick);unlock();rstop();
go.textContent='Start';left.textContent='';cue.textContent='Ready when you are';resetOrb()}
function finish(){var full=mins>=5;stopAll();cue.textContent='Well done';left.textContent='Notice how your body feels.';buzz([40,60,40]);
if(full){data=load();data.done.br=true;save(data);render()}}
go.onclick=function(){active?stopAll():start()};

var groups=['Hands: make gentle fists','Arms: bend elbows, tighten biceps','Shoulders: lift toward your ears','Face: scrunch eyes and jaw softly','Chest and back: draw shoulder blades together','Stomach: tighten gently','Legs: press thighs together and tighten','Feet: curl toes down'];
var rt=null,rOn=false,rgo=$('#rgo');
function rstop(){rOn=false;clearTimeout(rt);if(rgo){rgo.textContent='Start'}}
function rres(){rstop();$('#rcue').textContent='Ready when you are';$('#rsub').textContent=''}
function rdone(){rstop();$('#rcue').textContent='Well done';$('#rsub').textContent='Stay still as long as you like.';buzz([40,60,40]);data=load();data.done.rel=true;save(data);render()}
function rstep(i,tense){if(!rOn)return;if(i>=groups.length)return rdone();
if(tense){$('#rcue').textContent='Tense';$('#rsub').textContent=groups[i];buzz(25);rt=setTimeout(function(){rstep(i,false)},5000)}
else{$('#rcue').textContent='Let go';$('#rsub').textContent='Feel the difference. '+(i+1)+' of '+groups.length;buzz(15);rt=setTimeout(function(){rstep(i+1,true)},20000)}}
rgo.onclick=function(){if(rOn){rres();return}rOn=true;rgo.textContent='Stop';rstep(0,true)};
})();



// Time Capsule

async function loadTimeCapsule() {
    const container = document.getElementById("time-capsule");

    try {
        const response = await fetch("./capsules.json");
        if (!response.ok) throw new Error("Could not load capsules");

        const capsules = await response.json();

        // Pick the same discovery throughout each day
        const today = new Date();
        const dateKey = [
            today.getFullYear(),
            today.getMonth() + 1,
            today.getDate()
        ].join("-");

        // Simple date-based selection
        const hash = [...dateKey].reduce(
            (sum, char) => sum + char.charCodeAt(0), 0
        );

        const capsule = capsules[hash % capsules.length];

        // Build the display
        container.replaceChildren();

        const img = document.createElement("img");
        img.src = capsule.image;
        img.alt = capsule.title;

        const category = document.createElement("div");
        category.className = "capsule-category";
        category.textContent = capsule.category + " · " + capsule.era;

        const title = document.createElement("h2");
        title.className = "capsule-title";
        title.textContent = capsule.title;

        const fact = document.createElement("p");
        fact.className = "capsule-fact";
        fact.textContent = capsule.fact;

        const source = document.createElement("div");
        source.className = "capsule-source";
        source.textContent = "Source: " + capsule.source;

        container.append(img, category, title, fact, source);

    } catch (error) {
        console.error(error);
        container.textContent = "Today's discovery is taking a little break!";
    }
}

loadTimeCapsule();