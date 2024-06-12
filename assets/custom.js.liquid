  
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
      if(event.target.closest('[data-slide-index]')){
        let slideNumber = parseInt(event.target.closest('[data-slide-index]').getAttribute('data-slide-index'))
        const customEvent = new CustomEvent('PPModal:open', {
            detail: {
              slide: slideNumber,
            }
          });
      this.closest('section').dispatchEvent(customEvent);
      }
    }
    
  }
  customElements.define('masonry-grid', MasonryGrid);


  class PurplePandaModal extends HTMLElement{
    constructor() {
      super();
      this.slides = this.querySelectorAll('.modal-content .modal-slide[data-slide-index]');
      this.slideContent = this.querySelector('.modal-popup-image-container');
      this.content = this.querySelector('.modal-popup-container');
      console.log(this.slides);
    }

    connectedCallback(){
      console.log('Modal Scroll Carousel by PurplePanda Ecom')
      this.selectSlide();
      this.addListeners();
    }

  disconnectedCallback(){
      document.removeEventListener('keydown', this.handleKeys.bind(this));
      this.removeEventListener('click', this.handleClick.bind(this));
    }

    addListeners(){
      document.addEventListener('keydown', this.handleKeys.bind(this));
      this.addEventListener('click', this.handleClick.bind(this));
      this.closest('section').addEventListener('PPModal:open', this.handleEvent.bind(this));
    }

    handleEvent(event){
        let nextSlide = event.detail.slide
        this.selectSlide(nextSlide);
        this.open()
    }

    handleClick(event){
      if(event.target.closest('[data-close]')){
        this.close();
        return
      }

      if(event.target.closest('[data-prev]')){
        this.prevItem();
        return
      }

      if(event.target.closest('[data-next]')){
        this.nextItem();
        return
      }

      if(event.target.closest('[data-slide-index]')){
        let slideNumber = parseInt(event.target.closest('[data-slide-index]').getAttribute('data-slide-index'))
        this.selectSlide(slideNumber);
        return
      }
      
    }

    handleKeys({key}){
      console.log(key);

      if(!this.open){
        return
      }
      
      if(key === "Escape"){
        this.close();
      }
      if(key === "ArrowRight"){
        this.nextItem();  
      }

      if(key === "ArrowLeft"){
        this.prevItem();  
      }

    }

    nextItem(){
        this.selectSlide(((this.currentSlide + 1) % this.slides.length));
    }

prevItem() {
    let nextIndex = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
    this.selectSlide(nextIndex);
}
    
    selectSlide(index = 0){
      this.currentSlide = index;
      console.log(index);
      console.log(this.slides[index]);
      let image
      let videoObj
      if (this.slides[index].querySelector('.modal-image-container video')){
      image = this.slides[index].querySelector('.modal-image-container video').cloneNode(true);
      }else{
       image = this.slides[index].querySelector('.modal-image-container img').cloneNode(true);
        
      }
      console.log(image);

      this.slideContent.innerHTML = "";
      this.slideContent.appendChild(image);
      
      let content = this.slides[index].querySelector('.modal-info-container');
      this.content.innerHTML = content.innerHTML;


      
      this.selectAdjacentItems();
    }

    selectAdjacentItems() {
    const adjacentIndices = [];
    const numSlides = this.slides.length;

    // Calculate the indices of the three previous and three next items
    for (let i = -3; i <= 3; i++) {
        if (i !== 0) { // Skip adding the current index
            let index = (this.currentSlide + i) % numSlides;
            // Ensure the index is positive
            if (index < 0) {
                index += numSlides;
            }
            adjacentIndices.push(index);
        }
    }

    // Rearrange the indices to ensure correct ordering
    adjacentIndices.sort((a, b) => a - b);

    //Remove Duplicates
    let removedDuplicates = [...new Set(adjacentIndices)];
      console.log(removedDuplicates);


    let mobileGridContainer = this.querySelector('.modal-container [data-inspiration] .mansory-grid-mini');
      adjacentIndices.forEach(index => {
          let imageContainer = this.slides[index].querySelector('.modal-image-container').cloneNode(true);
          mobileGridContainer.appendChild(imageContainer);
      });
      
    // Select the slides corresponding to the adjacent indices

}

    open(){
      this.isOpen = true;
      this.classList.add('open');
      setTimeout(() => {
        this.setAttribute('open', true);
      }, "200");
    }

    close(){
      this.isOpen = false;
          this.classList.remove('open');
      setTimeout(() => {
        this.removeAttribute('open');
      }, "200");  
    }

  }

  customElements.define('x-modal-pp', PurplePandaModal);
