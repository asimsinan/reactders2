
function Liste() {

const yaziListesi=[
  {
    "id":1,
    "baslik":"Reacta Giriş",
    "yazar":"Mehmet",
    "yorum_sayisi":5,
    "puan":4
  },
  {
     "id":2,
    "baslik":"Web Teknolojileri",
    "yazar":"Sinan",
    "yorum_sayisi":1,
    "puan":5
  },
  {
     "id":3,
    "baslik":"JavaScript Temelleri",
    "yazar":"Ayşe",
    "yorum_sayisi":54,
    "puan":3
  }
];  
    return(
        <>
            <ul>
                {
                    yaziListesi.map(function (yazi) {
                        return <li key={yazi.id}>{yazi.baslik + ", " + yazi.yazar + ", " + yazi.yorum_sayisi + ", " + yazi.puan}</li>
                    }

                    )
                }
            </ul>
        </>
    )

}
export default Liste;