function getSlugFromURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get("slug");
  }
  
  async function getBlogDetail(slug) {
    const query = `
      {
          post(id: "${slug}", idType: SLUG) {
            author {
              node {
                name
                description
              }
            }
            title
            content
            date
            uri
            featuredImage {
              node {
                sourceUrl
              }
            }
            categories {
                  edges {
                    node {
                      name
                      slug
                      posts(first: 3) {
              edges {
                node {
                  title
                  uri
                  slug
                  excerpt
                  featuredImage {
                    node {
                      sourceUrl
                    }
                  }
                }
              }
            }
                    }
                  }
                }
          }
            categories {
          nodes {
            id
            name
            slug
            count
            posts(first: 3) {
              edges {
                node {
                  title
                  uri
                  slug
                  excerpt
                  featuredImage {
                    node {
                      sourceUrl
                    }
                  }
                }
              }
            }
          }
        }
        }
      `;
  
    try {
     
      const response = await fetch(
           `${"https://recycle-api.directmacro.com/graphql"}?query=${query}`,
       // `${"https://wp.directmacro.com/graphql"}?query=${query}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      
      const { data } = await response.json();
      console.log('data:', data);
      renderBlogDetail(data.post, data.categories.nodes);
    } catch (error) {
      return undefined;
    }
  }
  
  function renderBlogDetail(blog, categories) {

    //formating date
    function formatDate(apiDate) {
        const date = new Date(apiDate);
        const day = date.getDate();
        const month = date.toLocaleString('default', { month: 'long' });
        const year = date.getFullYear();
        return `${day} ${month} ${year}`;
      }

    document.getElementById("blogDate").innerHTML = formatDate(blog.date); 
    document.getElementById("blogTitle").innerHTML = blog.title; 
    document.getElementById("blogAuthor").innerHTML = blog.author.node.name; 

    console.log('blogs:', blog);
    console.log('Categories:', categories);
    const category = blog.categories.edges[0].node.name;

    const blogTop = `
    <div class="row overlap-section align-items-center justify-content-end z-index-0" style="margin-top: -100px;">
                    <div class="col-12 position-absolute left-minus-50px p-0 d-none d-md-block"><span id="blogCategory" class="alt-font text-black font-weight-700 opacity-1 letter-spacing-minus-7px text-big">${category}</span></div>                    
                    <div class="col-md-9 position-relative px-0">
                        <img src="${blog.featuredImage.node.sourceUrl}" alt="" class="w-100" data-no-retina="">
                    </div>
                </div>
    `

    document.getElementById("featuredImage").innerHTML = blogTop; 
  
    const blogTemplate = ` 
       <div class="content"> 
               ${blog.content}
       </div> `
  
   document.getElementById("blog-content").innerHTML = blogTemplate;    

   
   //Related Posts
    const relatedPostsCat = blog.categories.edges[0].node.posts.edges
    relatedPostsCat.forEach((post) => {

        const relatedPostsHtml = `
        <li class="grid-item wow animate__fadeIn">
                                  <div class="blog-post text-center border-radius-6px bg-white box-shadow box-shadow-large-hover">
                                      <div class="blog-post-image bg-gradient-fast-blue-purple">
                                          <a href="/blog/single.html?slug=${post.node.slug}"><img src="${post.node.featuredImage.node.sourceUrl || 'https://via.placeholder.com/800x560'}"  alt="${post.node.title}">
                                              <div class="blog-rounded-icon bg-white border-color-white absolute-middle-center">
                                                  <i class="feather icon-feather-arrow-right text-extra-dark-gray icon-extra-small"></i>
                                              </div>
                                          </a>
                                      </div>
                                      <div class="post-details padding-30px-all xl-padding-25px-lr">
                                          <a href="/blog/single.html?slug=${post.node.slug} class="post-author text-medium text-uppercase">23 February 2020</a> <br>
                                          <a href="/blog/single.html?slug=${post.node.slug} class="text-extra-dark-gray font-weight-500 alt-font d-block">${post.node.title}</a>
                                      </div>
                                  </div>
                              </li>
        `
        document.getElementById('relatedPosts').innerHTML += relatedPostsHtml;

 
    
    });


    
     
  }
  
  document.addEventListener("DOMContentLoaded", () => {
    const slug = getSlugFromURL();
    if (slug) {
      getBlogDetail(slug);
    } else {
      console.error("No slug provided in the URL");
      document.getElementById("blogTitle").textContent = "No blog found";
      document.getElementById("blog-detail").textContent =
        "The blog you are looking for does not exist.";
    }
  });
  