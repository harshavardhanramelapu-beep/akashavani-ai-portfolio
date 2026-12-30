// The outcome mapping below is adapted from the original product's simulation.
function leadStatusFor(outcome) {
  switch (outcome) {
    case "Interested": return "Interested";
    case "Appointment Booked": return "Qualified";
    case "Not Interested": return "Not Interested";
    case "Callback Requested": return "Callback";
    default: return "Contacted";
  }
}
const scenarios = {
  receptionist: [
    {id:"sample-hotel-1", name:"Sample Hotel", enquiry:"Banquet availability / 150 guests", incoming:true, outcome:"Callback Requested"}
  ],
  instant: [
    {id:"sample-academy-1", name:"Sample Academy", enquiry:"Weekend course admission", consent:true, outcome:"Interested"},
    {id:"sample-academy-2", name:"Sample Training Centre", enquiry:"Online course", consent:false, outcome:"Interested"}
  ],
  bulk: [
    {id:"sample-one", name:"Sample Studio", enquiry:"Requested follow-up", consent:true, outcome:"Appointment Booked"},
    {id:"sample-two", name:"Sample Cafe", enquiry:"No recorded permission", consent:false, outcome:"Interested"},
    {id:"sample-three", name:"Sample Clinic", enquiry:"Opted out", consent:true, optedOut:true, outcome:"Interested"},
    {id:"sample-one", name:"Sample Studio", enquiry:"Duplicate record", consent:true, outcome:"Interested"}
  ]
};
function simulate(records) {
  const seen = new Set();
  return records.map(record => {
    let reason = "";
    if (seen.has(record.id)) reason = "Duplicate record";
    else if (record.optedOut) reason = "Opted out";
    else if (!record.incoming && record.consent !== true) reason = "Missing permission";
    seen.add(record.id);
    if (reason) return {...record, outcome:"Skipped", status:"Not contacted", next:reason};
    const status = leadStatusFor(record.outcome);
    const next = status === "Interested" ? "Staff to arrange demo" : status === "Callback" ? "Staff to confirm callback" : status === "Qualified" ? "Review requested appointment" : "Record outcome";
    return {...record,status,next};
  });
}
function runScenario(key) {
  if (!Object.hasOwn(scenarios,key)) throw new Error("Unknown workflow");
  return simulate(scenarios[key]);
}

const $=id=>document.getElementById(id); let key='receptionist';
const names={receptionist:'AI Receptionist',instant:'Instant Leads',bulk:'Bulk Campaigns'};
function reset(){for(const id of ['processed','actionable','skipped'])$(id).textContent='0';$('results').replaceChildren();let row=document.createElement('tr');let cell=document.createElement('td');cell.colSpan=4;cell.textContent='Run a simulation to inspect the workflow.';row.append(cell);$('results').append(row)}
function run(){const rows=runScenario(key);$('processed').textContent=rows.length;$('actionable').textContent=rows.filter(r=>r.outcome!=='Skipped').length;$('skipped').textContent=rows.filter(r=>r.outcome==='Skipped').length;$('results').replaceChildren();for(const r of rows){const row=document.createElement('tr');for(const [i,value] of [r.name,r.enquiry,r.outcome,r.next].entries()){const cell=document.createElement('td');if(i===2){const pill=document.createElement('span');pill.className='pill'+(r.outcome==='Skipped'?' skip':'');pill.textContent=value;cell.append(pill)}else cell.textContent=value;row.append(cell)}$('results').append(row)}}
for(const b of document.querySelectorAll('[data-key]'))b.addEventListener('click',()=>{key=b.dataset.key;document.querySelectorAll('[data-key]').forEach(c=>c.classList.toggle('selected',c===b));$('title').textContent=names[key];reset()});
$('reset').addEventListener('click',reset);$('run').addEventListener('click',run);const requested=new URLSearchParams(location.search).get('workflow'); if (Object.hasOwn(names, requested)) document.querySelector('[data-key='+requested+']').click();run();
