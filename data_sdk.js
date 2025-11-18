// Simple data SDK using localStorage. Exposes window.dataSdk with init, create, list
(function(){
  const STORAGE_KEY = 'keri_feedback_data_v1';
  function readAll(){
    try{ const raw = localStorage.getItem(STORAGE_KEY); return raw ? JSON.parse(raw) : []; }catch(e){ console.error(e); return []; }
  }
  function writeAll(arr){ localStorage.setItem(STORAGE_KEY, JSON.stringify(arr)); }

  async function init(handler){
    // simulate async init
    const data = readAll();
    setTimeout(()=>{ if (handler && handler.onDataChanged) handler.onDataChanged(data); }, 0);
    return { isOk: true };
  }

  async function create(item){
    try{
      const all = readAll();
      // assign backend id
      item.__backendId = 'id_' + Date.now() + '_' + Math.floor(Math.random()*10000);
      all.push(item);
      writeAll(all);
      if (window.__dataSdkHandler && window.__dataSdkHandler.onDataChanged) window.__dataSdkHandler.onDataChanged(all);
      return { isOk: true, item };
    }catch(e){ console.error(e); return { isOk: false, error: e }; }
  }

  // expose
  window.dataSdk = {
    init: async function(handler){ window.__dataSdkHandler = handler || {}; return init(handler); },
    create,
    list: async function(){ return { isOk: true, data: readAll() }; },
    _clearForTesting: function(){ localStorage.removeItem(STORAGE_KEY); if (window.__dataSdkHandler && window.__dataSdkHandler.onDataChanged) window.__dataSdkHandler.onDataChanged([]); }
  };
})();
