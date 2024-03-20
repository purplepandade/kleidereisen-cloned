import {Modal} from '//kleidereisen.de/cdn/shop/t/59/assets/theme.js?v=140486113057133217481710938373';

  
  class MasonryGrid extends HTMLElement {
    constructor() {
      super();
    }

    connectedCallback(){
      console.log('Masonry Grid by PurplePanda Ecom')
      this.addEventListener('click', this.handleClicked.bind(this));
    }

    disconnectedCallback(){
      this.removeEventListener('click', this.handleClicked.bind(this));
    }

    handleClicked(event){
      console.log(event);
    }
    
  }

  // Define the custom element tag
  customElements.define('masonry-grid', MasonryGrid);