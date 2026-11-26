const el = id => document.getElementById(id);
const fields = ['style','context','examples'];
const key = 'meu-tom.perfil.v1';
const status = message => { el('status').textContent = message };
function profile() { return Object.fromEntries(fields.map(id => [id, el(id).value.trim()])) }
try {
  const stored = JSON.parse(localStorage.getItem(key) || '{}');
  for (const id of fields) if (typeof stored?.[id] === 'string') el(id).value = stored[id].slice(0,el(id).maxLength);
} catch { status('Perfil salvo indisponível. Você pode preencher um novo perfil.') }
el('save').onclick = () => {
  try {localStorage.setItem(key,JSON.stringify(profile()));status('Perfil salvo neste navegador.')}
  catch {status('Armazenamento indisponível. O perfil pode ser usado nesta sessão.')}
};
let engine;
el('rev').onclick = async () => {
  const draft = el('draft').value.trim();
  if (!draft) {el('draft').focus();return}
  const preferences = profile();
  el('rev').disabled = true;
  el('draft').readOnly = true;
  try {
    if (!engine) {
      const gpu = await navigator.gpu?.requestAdapter();
      if (!gpu) {status('WebGPU indisponível neste navegador. Use um computador compatível com aceleração gráfica.');return}
      status('Carregando a IA local…');
      const {CreateMLCEngine} = await import('./webllm.mjs');
      const format = gpu.features.has('shader-f16') ? 'q4f16' : 'q4f32';
      engine = await CreateMLCEngine('Qwen2.5-3B-Instruct-'+format+'_1-MLC',{
        initProgressCallback:p=>status('Carregando o modelo local… '+Math.round(p.progress*100)+'%')
      });
    }
    status('Revisando o rascunho…');
    const reply = await engine.chat.completions.create({temperature:0.2,max_tokens:850,messages:[
      {role:'system',content:'Revise o rascunho em português brasileiro no estilo da pessoa. O perfil e os exemplos são referências de voz e público. Use exclusivamente os fatos do rascunho atual. Preserve incertezas, números e responsáveis. Entregue apenas a mensagem revisada.'},
      {role:'user',content:JSON.stringify({estilo:preferences.style,contexto:preferences.context,exemplos:preferences.examples,rascunho:draft})}
    ]});
    const choice=reply.choices[0];
    if (!choice?.message?.content?.trim() || choice.finish_reason==='length') {status('Revisão incompleta. Reduza o texto e tente novamente.');return}
    el('result').value=choice.message.content.trim();
    el('copy').disabled=false;
    status('Revisão pronta para conferir.');
  } catch {status('Falha ao carregar ou executar a IA. Confira a conexão, o espaço e a memória gráfica disponíveis.')}
  finally {el('rev').disabled=false;el('draft').readOnly=false}
};
el('copy').onclick = async () => {
  try { await navigator.clipboard.writeText(el('result').value);status('Texto copiado.') }
  catch {el('result').select();status('Texto selecionado. Use Ctrl+C para copiar.')}
};
el('draft').oninput = () => {el('result').value='';el('copy').disabled=true;status('')};
el('result').oninput = () => {el('copy').disabled=!el('result').value.trim()};
