// Minimal elementSdk stub to support onConfigChange and setConfig
(function(){
  let config = {};
  const listeners = [];

  window.elementSdk = {
    init(options){
      if(options && options.defaultConfig) config = Object.assign({}, options.defaultConfig, config);
      // call onConfigChange if provided
      if(options && options.onConfigChange) {
        setTimeout(()=> options.onConfigChange(config), 0);
      }
      return { isOk: true };
    },
    setConfig(partial){
      config = Object.assign({}, config, partial);
      listeners.forEach(fn => { try{ fn(config); }catch(e){console.error(e);} });
    },
    registerOnConfigChange(fn){ if(typeof fn === 'function') listeners.push(fn); },
    getConfig(){ return Object.assign({}, config); }
  };
})();
