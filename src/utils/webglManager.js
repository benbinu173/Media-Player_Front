// WebGL Context Manager to prevent conflicts
let webglContexts = new Set();

export const registerWebGLContext = (context) => {
  webglContexts.add(context);
};

export const unregisterWebGLContext = (context) => {
  webglContexts.delete(context);
};

export const getWebGLContextCount = () => {
  return webglContexts.size;
};

export const isWebGLAvailable = () => {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && 
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch (e) {
    return false;
  }
}; 