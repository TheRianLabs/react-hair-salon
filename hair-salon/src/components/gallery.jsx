import photo1 from '../assets/gallery/photo1.jpeg'
import photo2 from '../assets/gallery/photo2.jpeg'
import photo3 from '../assets/gallery/photo3.jpeg'
import photo4 from '../assets/gallery/photo4.jpg'

function Gallery() {
    const photos = [
        {
            img: photo1,
            id: crypto.randomUUID()
        },
        {
            img: photo2,
            id: crypto.randomUUID()
        },
        {
            img: photo3,
            id: crypto.randomUUID()
        },
        {
            img: photo4,
            id: crypto.randomUUID()
        }
    ]
    
    return(
        <section id='gallery' className='py-20'>
            <div className='w-[90%] max-w-[1200px] mx-auto grid grid-cols-2 gap-0'>
                {photos.map(photo => (
                    <div key={photo.id}>
                        <img src={photo.img} alt=""/>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Gallery