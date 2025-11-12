const a = document.querySelector('.div-main')

const b = 
    {
        'images': ['director-facefamousee.jpg', 'aunties_of_comedy.jpg', 'facefamousee_dj.jpg', 'facefamousee_more.png', 'facefamousee_doublepeace.jpg', 'facefamousee_w_acts.jpg'],
        'titles': ['director & facefamousee', 'aunties of comedy', 'facefamousee', 'yimary\'s garden', 'facefamousee', 'talents at road rage & friends'],
        'description': ['Director of Fab Passion Fashion Week New England and facefamousee at the event\'s Meet & Greet.', 
                        'Aunties of Comedy having a photo moment after a successful "Road Rage and Friends" show at Sarah\'s on Park.', 
                        'facefamousee at the deejay controls at Sarah\'s on Park.', 
                        'Yimary\'s Garden having a photo moment with facefamousee & KellzGotJokes.', 
                        'facefamousee dj', 
                        'facefamousee, Road Rage, Terrence Lee, KellzGotJokes & Vendetta X']
    }
        
for (let i = 0; i < b['images'].length; i++)
    {
        a.innerHTML +=  `
                            <div class="div-item">
                                <img id="div-img" src="assets/image/${b['images'][i]}" alt="Director and @facefamousee.">
                                <h3>${b['titles'][i]}</h3>
                                <p>${b['description'][i]}</p>
                            </div>
                        `
    
    }