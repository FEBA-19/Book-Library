let currentBook = []
// let users = []
// Signin/sign up page
// authentication=()=>{
  
// }
// API Call
loadBooks = async()=>{
  try {
    const category= sessionStorage.getItem("category") 
    const query = category? category : "bestseller"  
    showLoader();
    const response = await fetch(`https://openlibrary.org/search.json?q=${query}`)
    const serverData = await response.json()
    const allData = serverData.docs
    displayBooks(allData)
    sessionStorage.removeItem("category");
  } catch (error) {
    console.log("API failed....");
  }
}
loadBooks()

// display filtered books
displayBooks=(books)=>{
  currentBook = books
  result.innerHTML=""
  books.forEach((data,index)=>{
    const image = data.cover_i
        ? `https://covers.openlibrary.org/b/id/${data.cover_i}-M.jpg`
        : "https://dummyimage.com/450x300/dee2e6/6c757d.jpg";
        result.innerHTML+=`
        <div class="col mb-5">
            <div class="card h-100">
                <!-- Book details-->
                <div class="card-body bg-secondary-subtle p-4">
                    <div class="text-center">
                        <!-- Book image-->
                        <img class="card-img-top" style="height: 25rem; width: 100%;  border-radius: 5px;" src="${image}" alt="No Image" />
                        <!-- Book Title-->
                        <h6 class="fw-bolder py-3">Book Title: <span
                                class="text-purple">${data.title}</span></h6>
                        <!-- Book Author-->
                        <h6 class="fw-bolder py-3">Author: <span
                                class="text-purple">${data.author_name}</span></h6>
                        <!-- Book first publish year-->
                        <h6 class="fw-bolder">First Publish Year: <span
                                class="text-purple">${data.first_publish_year}</span></h6>
                    </div>
                </div>
                <!-- Book actions-->
                <div class="card-footer p-4 pt-0 border-top-0 bg-transparent">
                    <div class="text-center"><button onclick="viewDetails(${index})" class="btn btn-purple mt-4"
                            href="#">View details</button></div>
                </div>
            </div>
        </div>`
    })  
}

// Search books
 searchButton=async(query)=>{
    try {  
        const search = document.getElementById("Searchbar").value || query
        showLoader();
        const filter_response = await fetch(`https://openlibrary.org/search.json?q=${search}`)
        const filtered = await filter_response.json()
        const data = filtered.docs
        displayBooks(data)
        document.getElementById("Searchbar").value = ""
    } catch (error) {
       console.log("Search failed...."); 
    }
 }

//  View Details
  viewDetails=(index)=>{
     const book = currentBook[index]
     if (!book) {
        console.error("Book data at index " + index + " is missing.");
        return;
    }
     sessionStorage.setItem("book",JSON.stringify(book))
     window.location.href="view_1.html"
  }

// Show loading symbol
  function showLoader(){
  result.innerHTML = `
    <div class="text-center w-100 my-5">
      <div class="spinner-border text-purple" role="status"></div>
    </div>
  `
}

// Redirect from view page to index page using categories in nav bar
function goToCategory(category){
  sessionStorage.setItem("category", category)
  window.location.href="index.html"
}

// Fetching individual details and displaying on view page up on clicking view details
 async function displayDetails(){
  try {
    const book = JSON.parse(sessionStorage.getItem("book"))
    showLoader1()
    const response1 = await fetch(`https://openlibrary.org${book.key}.json`)
    const data = await response1.json()
    let description = "No description available"

    if (data.description) {
      const temp = document.createElement("div")
      temp.innerHTML = typeof data.description === "string"
        ? data.description
        : data.description.value

      description = temp.textContent
    }
    const images = book.cover_i
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}.jpg`
        : "https://dummyimage.com/450x300/dee2e6/6c757d.jpg";
    viewpage.innerHTML=`
        <div class="col-lg-8 col-xl-7 col-xxl-6">
            <div class="my-5 text-center text-xl-start">
                <h1 class="display-5 fw-bolder text-white mb-5">${data.title}</h1>
                <p class="lead fw-normal text-white-50 mb-5"><i>${description}</i></p>
                <div class="d-grid gap-3 d-sm-flex justify-content-sm-center justify-content-xl-start">
                    <button onclick="readingList()" class="btn btn-outline-light btn-lg px-4 me-sm-3">Add to Reading List</button>
                </div>
            </div>
        </div>
        <div class="col-12 col-md-6 text-center">
        <img style="height: 400px; width: 400px;" class="img-fluid rounded-3 my-5" src="${images}" alt="..." />
        </div>`
  } catch (error) {
    console.log("Data fetch failed...."); 
  }
  
  
 }
 // Show loading symbol
  function showLoader1(){
  viewpage.innerHTML = `
    <div class="text-center w-100 my-5">
      <div class="spinner-border text-light" role="status"></div>
    </div>
  `
}
// Reading list 
readingList=()=>{
  const new_book = JSON.parse(sessionStorage.getItem("book"))
  // localStorage.setItem("rlist", JSON.stringify(new_book))
  let list = JSON.parse(localStorage.getItem("rlist"))
  if(!list){
    list = []
    list.push(new_book)
    localStorage.setItem("rlist",JSON.stringify(list))
    window.location.href = "view_2.html"
  }else if(list.some(item=>item.title == new_book.title)){
    alert("This book is already added!!")
  }else{
  list.push(new_book)
  localStorage.setItem("rlist",JSON.stringify(list))
  alert("Successfully added the book!!")
  window.location.href = "view_2.html"
  }
}

function viewRlist(){
  let list = JSON.parse(localStorage.getItem("rlist"))
  if (!list || list.length==0) {
  page2.innerHTML = `<div class="size d-flex justify-content-center align-items-center"><h2><i class="text-purple">No books added!!</i></h2></div>`
  return
}
  list.forEach((data,index)=>{
     const images = data.cover_i
        ? `https://covers.openlibrary.org/b/id/${data.cover_i}.jpg`
        : "https://dummyimage.com/450x300/dee2e6/6c757d.jpg";       
     page2.innerHTML+=`
    <div class="bg-purple text-light rounded my-5">
            <div class="d-flex justify-content-around flex-wrap p-5">
                <div>
                    <h4>Book Title: ${data.title}</h4>
                    <h4>Author: ${data.author_name}</h4>
                    <h4>First published year: ${data.first_publish_year}</h4>
                </div>
                <div class="mt-3"><img class="rounded" width="250px" height="250px" src="${images}" alt="no image"></div>
            </div>
            <div class="d-flex justify-content-center align-items-end">
                <button onclick="readbtn(${index})" class="btn btn-outline-light mb-5">Read Now</button>
                <button onclick="delbtn(${index})" class="btn btn-outline-light mb-5 ms-4">Remove Book</button>
            </div>
    </div>`
  })
    
}

const readbtn=(index)=>{ 
let list = JSON.parse(localStorage.getItem("rlist"))
sessionStorage.setItem("ind",JSON.stringify(list[index]))  
window.location.href="view_3.html"
}
const readdisplay=()=>{
  let read= JSON.parse(sessionStorage.getItem("ind"))
  if (!read) {
    read_book.innerHTML = `<h2 class="text-center mt-5">No book selected</h2>`
    return
  }else{
  read_book.innerHTML=`
 <h1 class="text-center">${read.title}</h1>
 <p class="mt-5"><i class="text-secondary">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum, quae eaque. Unde voluptatem magnam tenetur, atque necessitatibus eum? Consequuntur laboriosam quae nihil, beatae ab dicta non eligendi sit sunt voluptatibus!
    Necessitatibus commodi eos eum eius vel dolor ipsum sit architecto expedita doloribus fugit consectetur rem deleniti, aut repellendus, consequuntur animi natus rerum? Repudiandae voluptas repellendus suscipit cupiditate animi? Error, voluptates.
    Placeat suscipit illum, eaque eius harum ipsam enim voluptate ducimus commodi tenetur, culpa consequuntur explicabo, ullam ex earum quo rem optio perspiciatis illo praesentium corporis eveniet eligendi dicta odio. Magnam.
    Porro ab vero amet, nihil, unde quisquam et obcaecati officia ipsa, voluptatibus consequuntur fugit rem beatae est laborum earum cupiditate voluptatem illum molestiae iusto labore minus. Sapiente minus ipsam facilis!
    Quod et velit facere? Obcaecati corrupti itaque quia, rerum sed necessitatibus fuga reiciendis, voluptatem dicta cupiditate neque earum illo iusto? Rerum nesciunt recusandae repellendus maxime cumque. Quia debitis autem quis!
    Alias nesciunt doloribus optio a facere nam, ullam ea dolores nostrum similique corporis fuga libero beatae, ex id labore mollitia distinctio doloremque excepturi sunt veritatis delectus ad culpa ut. Alias!
    Quo vel possimus provident cumque, reprehenderit voluptates commodi quas. Eaque nostrum modi molestias! Eius, soluta, natus, nisi dignissimos atque facere animi quis doloremque rem error eligendi rerum magnam necessitatibus id.
    Mollitia possimus minus qui rerum odit vel quos obcaecati, odio voluptates delectus impedit dolore quod laboriosam, tempora maxime corporis temporibus assumenda quaerat placeat. Molestias eveniet iure facere vel enim quia.
    Fuga ad at harum obcaecati deserunt possimus tempora aperiam. Qui ea perspiciatis omnis nam totam iure delectus consequuntur ratione laudantium in, quasi quam reprehenderit optio beatae amet facere sequi deserunt.
    Asperiores labore aperiam nostrum officia ut rem, modi iusto, neque aliquid repellat velit dolor laboriosam repudiandae magnam dicta voluptas officiis, molestias nihil exercitationem veritatis animi ratione ducimus. Beatae, eveniet ut?
    Beatae enim odit eligendi dolores veniam recusandae fugiat reprehenderit, vero ducimus aut eos officiis tenetur! Reprehenderit sed provident id, quam recusandae architecto sunt, excepturi sint soluta quaerat voluptates, adipisci modi?
    Obcaecati, doloribus. Inventore, non quae temporibus adipisci sed animi unde natus totam, quibusdam ex magni error itaque! Obcaecati voluptatibus neque, sapiente similique repudiandae, aliquid voluptates explicabo atque vitae totam rem!
    Inventore impedit nostrum itaque animi, aperiam, eum, ut quae numquam voluptatem asperiores incidunt assumenda similique facere et dignissimos vel voluptatum quaerat expedita minus cupiditate tenetur? Provident nulla nostrum quasi aperiam.
    Magni incidunt ipsa distinctio sint temporibus atque perferendis obcaecati blanditiis, odio, mollitia itaque architecto! Repudiandae iste architecto libero eligendi reprehenderit ex debitis laboriosam accusamus officiis! Laudantium magnam ducimus earum laboriosam.
    Eaque ratione possimus saepe provident, nobis blanditiis maxime voluptate aliquam enim voluptatum neque, placeat reiciendis eum atque odit, culpa recusandae at distinctio. At iste ad cum vero dolorem distinctio. Dolor?
    Blanditiis magnam eius distinctio quos perspiciatis voluptatum consectetur vel culpa nobis ut odio officia facere necessitatibus qui dolores delectus impedit maiores velit nulla voluptate, eaque dolorem omnis. Architecto, sunt earum.
    Alias repudiandae corrupti esse, nam id a sequi laudantium doloremque et vel dolor expedita quibusdam, hic temporibus fugiat excepturi provident recusandae tenetur necessitatibus quae nobis dolorum quam vitae! Deserunt, excepturi.
    Minima, excepturi! Esse, fuga laborum repellendus impedit animi id! Illo, aliquam est, obcaecati hic dolores excepturi ea alias iste quas quia nemo dolorem accusamus veniam facere? Voluptas quasi quod totam!
    At fugiat cumque, officiis illum eligendi alias ea cum a odit voluptate! Sint delectus assumenda rem expedita, autem reprehenderit suscipit saepe possimus eveniet placeat, consectetur unde ratione adipisci tempora aut.
    Mollitia ipsa ipsum veniam consectetur aut laudantium ipsam enim debitis. Porro perferendis molestias laborum suscipit nulla a asperiores ducimus culpa, consectetur iusto atque, beatae corporis autem praesentium veniam dolore odit!
    Fuga obcaecati, enim quod consequuntur minima ratione odio nulla quas facilis id eveniet et, dolore incidunt quo nemo quae quaerat cumque odit? Reprehenderit possimus vitae tempora cum impedit, ducimus suscipit.
    Fuga odit eligendi excepturi cupiditate ipsam nam. Accusantium et voluptas quas autem facilis. Debitis nulla blanditiis, nisi maiores consectetur ullam reprehenderit perspiciatis nemo, amet nobis magni enim asperiores iure corporis!
    Iure culpa beatae harum, dolor illum error repellendus deserunt a voluptatum corporis doloribus non rerum reprehenderit, libero aliquid velit, quibusdam officia dolore? Accusamus laborum iusto voluptates exercitationem itaque alias nobis.
    Accusamus, nulla sequi voluptas natus iure eaque dolor aut delectus ratione atque excepturi animi quod, a neque optio libero minus aliquam qui cum quaerat ipsum dolorum! Sint sit repellat quae.
    Deleniti magni hic dolore mollitia et excepturi, cumque error rem dolor, possimus molestiae laudantium? Dolore quaerat in dignissimos molestiae, eius, nesciunt sint dolorem ratione, minima unde quam dolores enim illo.
    Voluptates nemo doloremque non quibusdam sed optio quis eveniet autem est atque ut beatae, provident vitae architecto cupiditate repudiandae ea nam quae. A dolores, dolore accusamus doloremque expedita non praesentium?
    Aliquid mollitia qui iusto deleniti ipsa, nostrum magni sint ullam, fugit nemo excepturi et voluptate itaque facilis autem possimus harum error? Ea labore distinctio rem laudantium magni ad unde molestias!
    Aliquid vero optio fugiat reiciendis perspiciatis, rem quos enim ratione unde quasi maxime esse commodi fugit nemo, nam quas repudiandae dolorem perferendis a! Repudiandae consequatur labore, dolorum voluptatum eveniet rem.
    Nam in totam minima minus. Itaque quia nam dignissimos exercitationem fugit officiis iste quisquam? Deleniti officiis sunt aliquid sed earum labore adipisci ex tempore atque, aperiam id, temporibus exercitationem incidunt!
    Est aliquid vitae ad commodi magni, doloribus temporibus? Eligendi consequatur eius harum ad, quisquam, qui minus exercitationem rerum laboriosam a praesentium eum nesciunt nisi! Animi quasi corrupti iste veniam saepe.
    Numquam, vero nobis? Veritatis dolores aspernatur nihil consequuntur tempora fuga molestias iusto deleniti cum provident possimus aperiam, recusandae odio eligendi quaerat deserunt illum dolorem inventore, ex numquam et ut quos.
    Tempora accusamus saepe nostrum animi impedit provident incidunt! Laboriosam debitis neque, reiciendis fugiat sapiente quasi sint libero iste reprehenderit nulla odio impedit, necessitatibus ut? Exercitationem nobis suscipit qui cum quos.
    Quaerat quis aspernatur aliquam error, optio labore tenetur! Eaque cum, ut, autem consectetur eveniet nesciunt eum iusto, quibusdam odio inventore rerum perspiciatis? Laudantium minima ea laboriosam unde et vero dolore.
    Autem tempora incidunt ab repellat magnam, in necessitatibus doloremque! Ipsa assumenda accusantium veritatis praesentium neque nobis facere iste impedit quisquam voluptatem, tempora, exercitationem quasi tempore, provident eum? Ipsa, maiores tenetur!
    Impedit repudiandae sit consectetur reprehenderit iste ipsam nemo animi ipsum laudantium quasi voluptatem, ratione quaerat blanditiis eveniet aliquid rem saepe perspiciatis, ad nihil sequi minima aspernatur eligendi! Minus, voluptatibus fugiat?
    Esse, quia sit odio asperiores laboriosam harum? Voluptate, aliquam, labore nisi blanditiis non rem, velit illo at perferendis deserunt atque maiores ex voluptatem sunt eum minima reprehenderit laboriosam? Nihil, odit.
    Sunt labore excepturi omnis iusto sint natus doloremque sequi commodi saepe eius repellendus aliquid ex, ab qui soluta illum blanditiis, ipsam maxime, laborum dolores dignissimos magnam! Doloremque illo maiores a!
    Ipsa, laboriosam tenetur quas facilis possimus debitis nobis autem consequatur, commodi, quisquam adipisci. Possimus reprehenderit labore at est sunt ratione placeat eaque hic explicabo quos, iure inventore ducimus velit debitis?
    Rem quas odio consequuntur obcaecati, natus illo similique quam sed recusandae omnis nostrum numquam, assumenda quo quae voluptates optio error eum eaque debitis distinctio. Perspiciatis ullam adipisci quod debitis. Eum.
    Ab dolorem et iure autem rem debitis voluptatem perspiciatis quos tempora, vitae iusto ullam aperiam provident quisquam assumenda odio voluptas nesciunt numquam quo inventore fuga incidunt esse. Mollitia, autem voluptas?</i></p>
 `
}
}

const delbtn=(index)=>{
let list = JSON.parse(localStorage.getItem("rlist"))
if(confirm("Are you sure you want to remove this book?")){
  list.splice(index,1)
  localStorage.setItem("rlist",JSON.stringify(list))
  alert("Book has been removed successfully!!")
  page2.innerHTML=""
  viewRlist()
}  
}
