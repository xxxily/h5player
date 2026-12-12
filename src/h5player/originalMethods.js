/* 保存重要的原始函数，防止被外部脚本污染 */
const originalMethods = {
  Object: {
    defineProperty: Object.defineProperty,
    defineProperties: Object.defineProperties
  },
  setInterval: window.setInterval,
  setTimeout: window.setTimeout,

  HTMLElement: window.HTMLElement,
  customElements: window.customElements,
  customElementsMethods: {
    /* 在扩展的隔离环境（如Safari的Userscripts默认注入方式）中customElements可能为null，需防御，否则脚本启动即报错 */
    define: window.customElements && window.customElements.define,
    get: window.customElements && window.customElements.get
  }
}

export default originalMethods
