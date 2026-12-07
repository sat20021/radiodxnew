const PROTOCOLS = {
            arterial: {
                aorta: {
                    name: "CT Aortography",
                    target: "Thoracic & Abdominal Aorta",
                    view: "full",
                    // PRACTICAL ACCURATE TIME AT 4.5 mL/s = ~14.8 seconds for Thoracic Aorta Arch Peak!
                    baseAortaArrival: 14.8,
                    color: "#ff6b00",
                    pathSVG: "M 110 440 L 128 380 L 145 310 Q 180 250, 232 230 L 235 265 C 230 275, 235 295, 242 295 Q 210 280, 182 270 C 158 250, 158 290, 182 305 Q 220 300, 252 290 C 255 258, 245 218, 255 208 C 265 198, 272 218, 260 238 L 260 500",
                    stages: [
                        { timeFactor: 0.0, title: "1. IV Start (Antecubital)", desc: "Bolus leaves injector into arm vein." },
                        { timeFactor: 0.35, title: "2. SVC & Right Heart", desc: "Arrives in SVC and Right Ventricle (~5.2s)." },
                        { timeFactor: 0.68, title: "3. Pulmonary Pass", desc: "Lungs capillary traversal & Left Heart (~10.0s)." },
                        { timeFactor: 1.0, title: "4. Aortic Arch Peak (Trigger)", desc: "Peak HU opacification of Thoracic Aorta (~14.8s)." },
                        { timeFactor: 1.25, title: "5. Abdominal Aorta", desc: "Contrast advances down to iliac bifurcation (~18.5s)." }
                    ]
                },
                ctpa: {
                    name: "CT Pulmonary Angiography (CTPA)",
                    target: "Pulmonary Arteries",
                    view: "chest",
                    baseAortaArrival: 10.5,
                    color: "#06b6d4",
                    pathSVG: "M 110 440 L 128 380 L 145 310 Q 180 250, 232 230 L 235 265 C 230 275, 235 295, 242 295 Q 210 280, 182 270 M 242 295 Q 270 280, 318 270",
                    stages: [
                        { timeFactor: 0.0, title: "1. Injection Start", desc: "Contrast enters antecubital vein." },
                        { timeFactor: 0.4, title: "2. SVC Passage", desc: "Reaches superior vena cava (~4.2s)." },
                        { timeFactor: 0.7, title: "3. Right Ventricle", desc: "Right ventricular outflow tract (~7.3s)." },
                        { timeFactor: 1.0, title: "4. Pulmonary Arteries Peak", desc: "Main & lobar pulmonary artery peak (~10.5s)." }
                    ]
                },
                neuro: {
                    name: "CTA Head & Neck",
                    target: "Carotids & Circle of Willis",
                    view: "head",
                    baseAortaArrival: 16.2,
                    color: "#6366f1",
                    pathSVG: "M 110 440 L 128 380 L 145 310 Q 180 250, 232 230 L 235 265 C 230 275, 235 295, 242 295 Q 270 280, 318 270 C 342 250, 342 290, 318 305 Q 280 300, 252 290 C 255 258, 245 218, 255 208 L 258 212 L 260 110 L 265 68",
                    stages: [
                        { timeFactor: 0.0, title: "1. IV Start", desc: "Injected at peripheral site." },
                        { timeFactor: 0.35, title: "2. Cardiopulmonary Circuit", desc: "Right heart and pulmonary pass (~5.6s)." },
                        { timeFactor: 0.75, title: "3. Common Carotid Arteries", desc: "Cervical carotid opacification (~12.1s)." },
                        { timeFactor: 1.0, title: "4. Circle of Willis Peak", desc: "Intracranial arterial peak phase (~16.2s)." }
                    ]
                },
                abdominal: {
                    name: "CT Abdominal Angiography",
                    target: "Celiac Trunk & SMA",
                    view: "abdomen",
                    baseAortaArrival: 18.0,
                    color: "#10b981",
                    pathSVG: "M 110 440 L 128 380 L 145 310 Q 180 250, 232 230 L 235 265 C 230 275, 235 295, 242 295 Q 210 280, 182 270 Q 220 300, 252 290 C 255 258, 245 218, 255 208 C 265 198, 272 218, 260 358 Q 282 348, 302 362",
                    stages: [
                        { timeFactor: 0.0, title: "1. Arm IV Site", desc: "Bolus initiated." },
                        { timeFactor: 0.4, title: "2. Cardiopulmonary Pass", desc: "Central circulation pass (~7.2s)." },
                        { timeFactor: 0.8, title: "3. Thoracic Aorta", desc: "Descending aorta level (~14.4s)." },
                        { timeFactor: 1.0, title: "4. Celiac & SMA Peak", desc: "Splanchnic arterial peak (~18.0s)." }
                    ]
                }
            },
            venous: {
                cava: {
                    name: "Superior / Inferior Vena Cavography",
                    target: "Caval Veins",
                    view: "chest",
                    baseAortaArrival: 6.0,
                    color: "#38bdf8",
                    pathSVG: "M 110 440 L 128 380 L 145 310 Q 180 250, 232 230 L 235 265 L 240 300 L 240 500",
                    stages: [
                        { timeFactor: 0.0, title: "1. Peripheral Vein", desc: "Injection start." },
                        { timeFactor: 0.5, title: "2. Subclavian Vein", desc: "Upper venous trunk (~3.0s)." },
                        { timeFactor: 1.0, title: "3. SVC Peak Phase", desc: "Superior Vena Cava opacification (~6.0s)." }
                    ]
                }
            }
        };

        /* ===== IV SITES: delay = extra seconds vs antecubital (avg adult estimate), maxFlow = typical safe mL/s ===== */
const SITES = {
    hand:    { key:'hand',    name:'Hand (dorsal)',      delay:3,   maxFlow:3,   prefix:'M 95 490 L 110 440 L 128 380 L 145 310 Q 180 250, 232 230' },
    forearm: { key:'forearm', name:'Forearm',            delay:1.5, maxFlow:4,   prefix:'M 110 440 L 128 380 L 145 310 Q 180 250, 232 230' },
    ac:      { key:'ac',      name:'Antecubital',        delay:0,   maxFlow:5,   prefix:'M 110 440 L 128 380 L 145 310 Q 180 250, 232 230' },
    ej:      { key:'ej',      name:'External jugular',   delay:-3,  maxFlow:3,   prefix:'M 224 150 L 228 190 L 232 230' },
    picc:    { key:'picc',    name:'PICC / Central line',delay:-4,  maxFlow:4,   prefix:'M 232 230' },
    foot:    { key:'foot',    name:'Foot (dorsal)',      delay:14,  maxFlow:2.5, prefix:'M 205 858 L 205 700 L 222 560 L 240 500 L 240 300' }
};
const BASE_PREFIX = 'M 110 440 L 128 380 L 145 310 Q 180 250, 232 230';
// Cardiac output factor: avg Indian adult ~60 kg, CO ~5 L/min = 1.0
const CO = { avg: 1.0, low: 1.3, high: 0.8 };
const META = {
    aorta:     ['Aortic Arch Arrival',            'Trigger ROI: descending aorta at carina, 150 HU'],
    ctpa:      ['Pulmonary Trunk Trigger',        'Trigger ROI: main pulmonary artery, 100-150 HU'],
    neuro:     ['Carotid / Circle of Willis',     'Trigger ROI: aortic arch, 150 HU'],
    abdominal: ['Celiac / SMA Arrival',           'Trigger ROI: abdominal aorta at celiac, 150 HU'],
    cava:      ['SVC Opacification',              'ROI: SVC / right atrium']
};
let currentSite = 'ac';
const HU_SLOPE = 50; // approx. aortic upslope (HU/s) at 4.5 mL/s; scales with flow. Estimate.

/* ===== EXTRA PROTOCOLS (reference: avg adult, antecubital IV, 4.5 mL/s). Verify with your department protocol. ===== */
(function () {
    const T = { aorta: PROTOCOLS.arterial.aorta, ctpa: PROTOCOLS.arterial.ctpa, neuro: PROTOCOLS.arterial.neuro, abd: PROTOCOLS.arterial.abdominal, cava: PROTOCOLS.venous.cava };
    // [key, name, target, view, pathTemplate, color, triggerArrival(s), peakStageTitle, label, ROI text, scanDelay after trigger (s)]
    const A = [
        ['coronary','Coronary CTA','Coronary arteries & aortic root','chest','aorta','#f43f5e',16,'Aortic Root / Coronary Opacification','Aortic Root / LA Trigger','Trigger ROI: descending aorta at LA level, 150-180 HU. ECG-gated scan.',4.5],
        ['pvmap','Pulmonary Vein / LA CTA','Left atrium & pulmonary veins','chest','aorta','#e879f9',15,'Left Atrium Peak','Left Atrium Trigger','Trigger ROI: left atrium, 150 HU.',4],
        ['renal','Renal CTA','Renal arteries','abdomen','abd','#84cc16',18.5,'Renal Artery Peak','Renal Artery Arrival','Trigger ROI: aorta at renal level (L1), 150 HU.',4],
        ['runoff','Peripheral CTA (Aorto-iliac & Run-off)','Abdominal aorta to foot arteries','full','abd','#f59e0b',19,'Aorto-iliac Peak','Infrarenal Aorta Trigger','Trigger ROI: infrarenal aorta, 150 HU. Chase the bolus down the legs.',5],
        ['liver_ea','Liver (Early Arterial)','Hepatic arteries, arterial-portal shunts','abdomen','abd','#fdba74',18,'Early Arterial Phase','Aorta Trigger (Liver early)','Trigger ROI: aorta at celiac, 150 HU. Early (true) arterial scan ~25 s total; published work used a 6 s delay after a 100 HU trigger.',6],
        ['liver_a','Liver (Late Arterial)','HCC / hypervascular lesions','abdomen','abd','#fb923c',18,'Late Arterial Phase','Aorta Trigger (Liver)','Trigger ROI: aorta at celiac, 150 HU. Late arterial scan ~35-40 s total.',17],
        ['pancreas_a','Pancreas (Pancreatic Phase)','Pancreatic parenchyma','abdomen','abd','#facc15',18,'Pancreatic Phase','Aorta Trigger (Pancreas)','Trigger ROI: aorta at celiac, 150 HU. Pancreatic phase ~40-45 s total.',23],
        ['kidney_a','Kidney (Corticomedullary)','Renal cortex & arteries','abdomen','abd','#f97316',18,'Corticomedullary Phase','Aorta Trigger (Kidney)','Trigger ROI: aorta at renal level, 150 HU. Corticomedullary ~30-35 s total.',13],
        ['abd_a','Abdomen-Pelvis (Late Arterial)','Hypervascular organs & bowel','abdomen','abd','#34d399',18,'Late Arterial Phase','Aorta Trigger (Abdomen)','Trigger ROI: aorta at celiac, 150 HU. Late arterial ~30-35 s total.',14],
        ['trauma_a','Polytrauma (Arterial)','Whole body: vessels, active bleed','full','aorta','#ef4444',17,'Arterial Phase','Aorta Trigger (Trauma)','Trigger ROI: descending aorta, 150 HU. Arterial scan ~25-30 s total.',9]
    ];
    A.forEach(([key,name,target,view,tpl,color,arr,peak,label,roi,sd]) => {
        const t = T[tpl], stages = t.stages.map(s => ({ ...s }));
        const pi = stages.findIndex(s => s.timeFactor === 1);
        stages[pi].title = `${pi + 1}. ${peak} (Trigger)`; stages[pi].desc = roi;
        PROTOCOLS.arterial[key] = { name, target, view, baseAortaArrival: arr, color, pathSVG: t.pathSVG, stages, scanDelay: sd };
        META[key] = [label, roi];
    });
    // [key, name, target, view, pathTemplate, color, scanTime(s), [[factor,title,desc]...], label, text]
    const V = [
        ['liver_v','Liver (Portal & Venous)','Portal vein, hepatic veins, parenchyma','abdomen','abd','#38bdf8',70,[[0.5,'Late Arterial Window','Arterial phase for hypervascular lesions.'],[1,'Portal Venous Phase','Portal vein and liver parenchyma peak.'],[2.57,'Venous / Delayed Phase','Equilibrium: washout, capsule, cholangiocarcinoma.']],'Portal Venous Scan','Portal ~70 s, arterial ~35 s, venous/delayed ~180 s.'],
        ['pancreas_v','Pancreas (Pancreatic + Portal)','Pancreas, SMV, portal vein','abdomen','abd','#22d3ee',70,[[0.6,'Pancreatic Phase','Peak pancreatic parenchymal enhancement.'],[1,'Portal Venous Phase','Portal/SMV opacification, liver metastases.']],'Portal Venous Scan','Pancreatic ~40-45 s, portal venous ~70 s.'],
        ['kidney_v','Kidney / Urogram','Renal parenchyma & collecting system','abdomen','abd','#2dd4bf',95,[[0.33,'Corticomedullary Phase','Bright cortex, dark medulla.'],[1,'Nephrographic Phase','Homogeneous parenchyma. Excretory phase is a separate scan at 7-10 min.']],'Nephrographic Scan','Corticomedullary ~30-35 s, nephrographic ~90-100 s, excretory 7-10 min.'],
        ['abd_v','Abdomen-Pelvis (Portal Venous)','Solid organs, bowel, nodes','abdomen','abd','#60a5fa',70,[[0.45,'Late Arterial (optional)','Only if the protocol asks for it.'],[1,'Portal Venous Phase','Routine abdomen peak.']],'Portal Venous Scan','Routine portal venous ~70 s (range 60-80 s).'],
        ['entero_v','CT Enterography','Small bowel wall','abdomen','abd','#14b8a6',70,[[0.69,'Enteric Phase','Mucosal enhancement of bowel wall.'],[1,'Portal Venous Phase','Bowel wall, mesenteric veins.']],'Portal Venous Scan','Enteric ~45-50 s, portal venous ~70 s.'],
        ['chest_v','Chest (Routine Venous)','Mediastinum, lungs, pleura','chest','aorta','#7dd3fc',60,[[0.5,'Central Circulation Pass','Heart and great vessels filling.'],[1,'Mediastinal Venous Phase','Routine chest enhancement.']],'Chest Venous Scan','Routine chest ~60 s (range 45-70 s).'],
        ['neck_v','Neck Soft Tissue','Thyroid, nodes, masses','head','neuro','#a5b4fc',60,[[0.5,'Central Circulation Pass','Right heart and carotid inflow.'],[1,'Neck Venous Phase','Soft tissue, nodes, jugular veins.']],'Neck Venous Scan','Neck ~60 s (range 50-70 s).'],
        ['brain_v','Brain (Post-contrast)','Tumor, abscess, enhancing lesions','head','neuro','#c4b5fd',90,[[1,'Post-contrast Brain','Parenchymal / meningeal enhancement. Some lesions need a 3-5 min delay.']],'Brain Scan','~90 s; extend to 3-5 min for lesion work-up.'],
        ['cvs','CT Cerebral Venography','Dural sinuses & cortical veins','head','neuro','#06b6d4',45,[[0.5,'Cardiopulmonary Pass','Contrast through heart and lungs.'],[1,'Dural Sinus Peak','Sagittal and transverse sinus opacification.']],'Sinus Peak Scan','Sinuses ~40-50 s.'],
        ['trauma_v','Polytrauma (Portal Venous)','Solid organ injury, venous bleed','full','aorta','#93c5fd',70,[[0.37,'Arterial Reference','Arterial phase done first.'],[1,'Portal Venous Phase','Parenchymal injury, venous / delayed bleed.']],'Portal Venous Scan','Portal venous ~70 s.'],
        ['aorta_v','Aorta Delayed (Post-EVAR / Endoleak)','Stent graft & endoleak','full','aorta','#818cf8',75,[[0.2,'Arterial Reference','Early arterial scan first.'],[1,'Delayed Phase','Type II endoleak and slow-flow leaks.']],'Delayed Scan','Delayed ~60-90 s after arterial.'],
        ['cvg_leg','CT Venography (Lower limb / Pelvis)','Iliac, femoral, popliteal veins','full','cava','#6366f1',150,[[0.5,'Central Venous Return','Contrast returns via heart.'],[1,'Indirect Venous Phase','Deep veins opacified.']],'Venography Scan','Deep veins ~120-180 s.']
    ];
    V.forEach(([key,name,target,view,tpl,color,base,st,label,text]) => {
        const t = T[tpl];
        const stages = [[0,'IV Start','']].concat(st).map(([f,ti,d],i) => ({ timeFactor: f, title: `${i + 1}. ${ti}`, desc: d }));
        PROTOCOLS.venous[key] = { name, target, view, baseAortaArrival: base, color, pathSVG: t.pathSVG, stages, span: Math.max(1.25, ...stages.map(s => s.timeFactor)), damp: 0.4 };
        META[key] = [label, text];
    });
})();


let currentCategory = 'arterial';
        let currentProtocolKey = 'aorta';
        let isPlaying = false;
        let animProgress = 0; 
        let animSpeed = 1.0;
        let animationFrameId = null;

        function switchCategory(cat) {
            currentCategory = cat;
            const firstKey = Object.keys(PROTOCOLS[cat])[0];
            
            const btnArterial = document.getElementById('cat-arterial');
            const btnVenous = document.getElementById('cat-venous');
            const catTitle = document.getElementById('protocol-category-title');

            if (cat === 'arterial') {
                btnArterial.className = "flex-1 py-2 px-3 rounded-xl bg-red-600/90 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2";
                btnVenous.className = "flex-1 py-2 px-3 rounded-xl bg-slate-900 text-slate-300 font-bold text-xs hover:text-white transition flex items-center justify-center gap-2";
                catTitle.innerHTML = `<svg class="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg> Arterial CTA Protocols`;
            } else {
                btnVenous.className = "flex-1 py-2 px-3 rounded-xl bg-blue-600/90 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2";
                btnArterial.className = "flex-1 py-2 px-3 rounded-xl bg-slate-900 text-slate-300 font-bold text-xs hover:text-white transition flex items-center justify-center gap-2";
                catTitle.innerHTML = `<svg class="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"/></svg> Venous Phase Protocols`;
            }

            renderProtocolButtons();
            selectProtocol(firstKey);
        }

        function renderProtocolButtons() {
            const container = document.getElementById('pathway-buttons');
            container.innerHTML = '';
            const protos = PROTOCOLS[currentCategory];

            Object.keys(protos).forEach(key => {
                const proto = protos[key];
                const isActive = key === currentProtocolKey;
                const btn = document.createElement('button');
                btn.onclick = () => selectProtocol(key);
                btn.id = `proto-${key}`;
                btn.className = `w-full text-left p-2.5 rounded-xl border transition flex items-center justify-between text-xs ${isActive ? (currentCategory === 'arterial' ? 'border-orange-500/50 bg-orange-500/10 text-white' : 'border-blue-500/50 bg-blue-500/10 text-white') : 'border-slate-800 bg-slate-900/50 hover:bg-slate-800/80 text-slate-300'}`;
                
                btn.innerHTML = `
                    <div>
                        <div class="font-bold">${proto.name}</div>
                        <div class="text-slate-400 text-[10px]">Target: ${proto.target}</div>
                    </div>
                    <span class="w-2.5 h-2.5 rounded-full shadow-sm" style="background-color: ${proto.color}"></span>
                `;
                container.appendChild(btn);
            });
        }

        function sitePath(proto) { return proto.pathSVG.replace(BASE_PREFIX, SITES[currentSite].prefix); }
function stageTitle(stg, idx) { return idx === 0 ? `1. IV Start (${SITES[currentSite].name})` : stg.title; }
function stageDesc(stg, idx) {
    if (idx === 0) return `Bolus leaves injector into ${SITES[currentSite].name} vein (max ${SITES[currentSite].maxFlow} mL/s).`;
    return stg.desc.replace(/\s*\(~[\d.]+s\)/, '');
}
function highlightSite() {
    Object.keys(SITES).forEach(k => {
        const m = document.getElementById('mk-' + k);
        if (m) { m.setAttribute('fill', k === currentSite ? '#ff6b00' : '#38bdf8'); m.setAttribute('r', k === currentSite ? 9 : 6); }
    });
    const sel = document.getElementById('inp-site');
    if (sel) sel.value = currentSite;
}
function setIVSite(key) {
    currentSite = key;
    highlightSite();
    selectProtocol(currentProtocolKey);
}
function updateSiteInfo(m) {
    const p = PROTOCOLS[currentCategory][currentProtocolKey];
    const meta = META[currentProtocolKey] || ['Peak Arrival', ''];
    document.getElementById('calc-peaklabel').innerText = meta[0];
    const rate = parseFloat(document.getElementById('inp-rate').value);
    const isV = currentCategory === 'venous'; const sd = p.scanDelay ?? 4.5;
    let h = `<div class="text-emerald-400 font-semibold">${meta[1].replace(/\d+(?:-\d+)? HU/, m.thr + ' HU')}</div>` +
            `<div class="text-slate-300">${isV ? `Scan starts ~${m.practicalArrival.toFixed(0)} s after injection start${m.fixedVenous ? '' : ' (' + m.site.name + ')'}.` : `Trigger reached ~${m.practicalArrival.toFixed(1)} s after injection start (${m.site.name}). Scan starts ~${(m.practicalArrival + sd).toFixed(0)} s (trigger +${sd} s).`}</div>`;
    if (!isV) {
        const at = t => (m.practicalArrival - m.huShift + (t - 150) / (HU_SLOPE * (m.eff / 4.5))).toFixed(1);
        h += `<div class="text-slate-400">Trigger time by threshold: 100 HU ${at(100)} s | 120 HU ${at(120)} s | 150 HU ${at(150)} s | 180 HU ${at(180)} s</div>`;
    } else if (m.fixedVenous) {
        h += `<div class="text-slate-400">Venous scan time is fixed from the start of injection (standard references). IV site is not applied.</div>`;
    }
    if (rate > m.site.maxFlow) h += `<div class="text-amber-400">Warning: ${rate.toFixed(1)} mL/s is too high for ${m.site.name}. Timing calculated at ${m.eff} mL/s.</div>`;
    if (m.site.key === 'foot' && (currentCategory === 'arterial' && currentProtocolKey !== 'runoff'))
        h += `<div class="text-red-400">Warning: foot IV is a last-resort route (use only when both arms are unavailable, e.g. bilateral breast / axillary surgery). The bolus is slower and more dispersed, and the +14 s shown is an estimate, not a published standard. Use bolus tracking only (start monitoring at the usual ~10 s after injection, 2 s interval), never a fixed delay. Neck (external jugular) or a central line may be better if available.</div>`;
    document.getElementById('site-warn').innerHTML = h;
}

// PRACTICAL ACCURATE CALCULATOR FORMULA
        function getComputedTimes() {
            const vol = parseFloat(document.getElementById('inp-vol').value);
            const rate = parseFloat(document.getElementById('inp-rate').value);
            const conc = parseFloat(document.getElementById('inp-conc').value);

            const site = SITES[currentSite];
            const eff = Math.min(rate, site.maxFlow);
            const co = 1; // one standard adult circulation
            const injectionDuration = vol / eff;
            const proto = PROTOCOLS[currentCategory][currentProtocolKey];
            
            // Flow Rate Correction: 4.5 mL/s is baseline. Higher rate speeds up arrival by ~1.5 - 2s!
            
            const thr = parseInt(document.getElementById('inp-hu').value, 10) || 150;
            const huShift = (thr - 150) / (HU_SLOPE * (eff / 4.5)); // trigger threshold vs 150 HU reference
            const fixedVenous = currentCategory === 'venous' && currentProtocolKey !== 'cava'; // venous scan = fixed time from injection start
            const practicalArrival = fixedVenous ? proto.baseAortaArrival
                : Math.max(3, (proto.baseAortaArrival + site.delay) * co + (4.5 - eff) * 0.9 + huShift);

            const idr = (conc * eff) / 1000;
            const totalMass = (conc * vol) / 1000;

            return { injectionDuration, practicalArrival, idr, totalMass, eff, site, thr, huShift, fixedVenous };
        }

        function updateCalculator() {
            const metrics = getComputedTimes();

            document.getElementById('val-vol').innerText = document.getElementById('inp-vol').value + ' mL';
            document.getElementById('val-rate').innerText = parseFloat(document.getElementById('inp-rate').value).toFixed(1) + ' mL/s';
            document.getElementById('val-conc').innerText = document.getElementById('inp-conc').value + ' mg I/mL';
            document.getElementById('val-saline').innerText = document.getElementById('inp-saline').value + ' mL';

            document.getElementById('calc-duration').innerText = metrics.injectionDuration.toFixed(1) + ' s';
            document.getElementById('calc-idr').innerText = metrics.idr.toFixed(2) + ' g I/s';
            document.getElementById('calc-mass').innerText = metrics.totalMass.toFixed(1) + ' g I';
            document.getElementById('calc-peaktime').innerText = metrics.practicalArrival.toFixed(1) + ' s';
            updateSiteInfo(metrics);

            renderTimelineUI();
            updateAnimationPosition();
        }

        function selectProtocol(key) {
            currentProtocolKey = key;
            const proto = PROTOCOLS[currentCategory][key];

            document.getElementById('bolusPathTracer').setAttribute('d', sitePath(proto));
            document.documentElement.style.setProperty('--bolus-color', proto.color);
            document.getElementById('grad-stop-2').setAttribute('stop-color', proto.color);

            renderProtocolButtons();
            setAnatomicalView(currentSite === 'foot' ? 'full' : proto.view);
            updateCalculator();
            restartAnimation();
        }

        function renderTimelineUI() {
            const proto = PROTOCOLS[currentCategory][currentProtocolKey];
            const metrics = getComputedTimes();
            const container = document.getElementById('timeline-list');
            container.innerHTML = '';

            proto.stages.forEach((stg, idx) => {
                const stageTime = metrics.practicalArrival * stg.timeFactor;
                
                const item = document.createElement('div');
                item.className = `p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${idx === 0 ? 'bg-orange-500/20 border-orange-500/50 text-white shadow-md' : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:bg-slate-800/50'}`;
                item.id = `timeline-item-${idx}`;
                item.onclick = () => jumpToProgress((stg.timeFactor / (proto.span || 1.25)) * 100);

                item.innerHTML = `
                    <div>
                        <div class="font-bold text-xs text-slate-200">${stageTitle(stg, idx)}</div>
                        <div class="text-[10px] opacity-75 text-slate-400">${stageDesc(stg, idx)}</div>
                    </div>
                    <div class="text-right">
                        <span class="text-xs font-extrabold font-mono text-emerald-400">${stageTime.toFixed(1)} s</span>
                    </div>
                `;
                container.appendChild(item);
            });
        }

        function setAnatomicalView(view) {
            const svg = document.getElementById('humanBodySvg');
            const title = document.getElementById('view-title');
            const subtitle = document.getElementById('view-subtitle');

            ['full', 'head', 'chest', 'abdomen'].forEach(v => {
                const btn = document.getElementById(`btn-view-${v}`);
                if (btn) btn.className = "px-3 py-1.5 rounded-xl text-slate-300 hover:text-white transition";
            });

            const activeBtn = document.getElementById(`btn-view-${view}`);
            if (activeBtn) activeBtn.className = "px-3 py-1.5 rounded-xl bg-sky-600 text-white font-semibold shadow-md transition";

            if (view === 'head') {
                svg.style.transform = "scale(2.3) translateY(170px)";
                title.innerText = "Head & Neck Region"; subtitle.innerText = "Cerebrovascular Target Zone";
            } else if (view === 'chest') {
                svg.style.transform = "scale(1.9) translateY(75px)";
                title.innerText = "Cardiopulmonary Chest Region"; subtitle.innerText = "Thoracic Aorta & Pulmonary";
            } else if (view === 'abdomen') {
                svg.style.transform = "scale(1.8) translateY(-60px)";
                title.innerText = "Abdomen & Pelvic Region"; subtitle.innerText = "Abdominal Aorta & Splanchnic";
            } else {
                svg.style.transform = "scale(1) translateY(0px)";
                title.innerText = "Full Body Pro-Vascular View"; subtitle.innerText = "Anatomically Accurate Projections";
            }
        }

        function togglePlay() {
            if (!isPlaying && animProgress >= 100) animProgress = 0;
            isPlaying = !isPlaying;
            document.getElementById('lbl-play').innerText = isPlaying ? 'Pause' : 'Play';
            if (isPlaying) {
                lastTimestamp = performance.now();
                animationFrameId = requestAnimationFrame(stepAnimation);
            } else if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
            }
        }

        function restartAnimation() {
            animProgress = 0;
            updateAnimationPosition();
            if (!isPlaying) togglePlay();
        }

        function jumpToProgress(pct) {
            animProgress = pct;
            updateAnimationPosition();
        }

        function onScrubberInput(val) {
            animProgress = parseFloat(val);
            updateAnimationPosition();
        }

        function setSpeed(spd) {
            animSpeed = spd;
            [0.5, 1.0, 2.0].forEach(s => {
                const btn = document.getElementById(`speed-${s.toString().replace('.', '')}`);
                if (btn) btn.className = s === spd ? "px-2.5 py-1 rounded-xl bg-orange-500 text-white font-bold shadow-md" : "px-2.5 py-1 rounded-xl text-slate-400 hover:text-white";
            });
        }

        let lastTimestamp = 0;
        function stepAnimation(timestamp) {
            if (!isPlaying) return;

            const delta = (timestamp - lastTimestamp) / 1000;
            lastTimestamp = timestamp;

            animProgress += (delta * 14) * animSpeed;

            if (animProgress >= 100) {
                animProgress = 100;
                isPlaying = false;
                document.getElementById('lbl-play').innerText = 'Play';
            }

            updateAnimationPosition();

            if (isPlaying) {
                animationFrameId = requestAnimationFrame(stepAnimation);
            }
        }

        function updateAnimationPosition() {
            const path = document.getElementById('bolusPathTracer');
            const totalLen = path.getTotalLength();
            if (totalLen === 0) return;

            const currentLen = (animProgress / 100) * totalLen;
            const pt = path.getPointAtLength(currentLen);

            const head = document.getElementById('bolusHeadMarker');
            head.setAttribute('cx', pt.x);
            head.setAttribute('cy', pt.y);

            path.style.strokeDasharray = `${currentLen} ${totalLen}`;
            path.style.strokeDashoffset = '0';

            document.getElementById('anim-scrubber').value = animProgress;

            const proto = PROTOCOLS[currentCategory][currentProtocolKey];
            const metrics = getComputedTimes();
            const currentSeconds = (animProgress / 100) * (metrics.practicalArrival * (proto.span || 1.25));

            document.getElementById('live-time-display').innerText = currentSeconds.toFixed(1) + ' s';
            document.getElementById('stage-progress-pct').innerText = currentSeconds.toFixed(1) + ' s';

            let currentStageIdx = 0;
            
            for (let i = proto.stages.length - 1; i >= 0; i--) {
                if (currentSeconds >= metrics.practicalArrival * proto.stages[i].timeFactor) {
                    currentStageIdx = i;
                    break;
                }
            }

            const activeStage = proto.stages[currentStageIdx];
            document.getElementById('stage-badge').innerText = `Stage ${currentStageIdx + 1} / ${proto.stages.length}`;
            document.getElementById('stage-title').innerText = stageTitle(activeStage, currentStageIdx);
            document.getElementById('stage-desc').innerText = stageDesc(activeStage, currentStageIdx);

            proto.stages.forEach((stg, idx) => {
                const item = document.getElementById(`timeline-item-${idx}`);
                if (item) {
                    if (idx === currentStageIdx) {
                        item.className = "p-2.5 rounded-xl border bg-orange-500/20 border-orange-500/50 text-white font-bold shadow-md transition-all";
                    } else {
                        item.className = "p-2.5 rounded-xl border bg-slate-900/50 border-slate-800 text-slate-400 transition-all";
                    }
                }
            });
        }

        window.addEventListener('DOMContentLoaded', () => {
            renderProtocolButtons();
            highlightSite();
            selectProtocol('aorta');
        });
