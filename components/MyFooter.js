class MyFooter extends HTMLElement {
    constructor() {
        super();

        const shadow = this.attachShadow({ mode: 'open' });

        shadow.innerHTML = `
            <style>
                #footerbody {
                    margin: 0px;
                    padding: 0px;
                    
                    width: 500px;
                    height: 800px;
                
                    backgrounnd-color: #111;
                    color: blue;

                    list-style: none;
                }


            </style>

            <div id="footerbody">

            </div>

        `

    }
}

customElements.define('my-footer', MyFooter);