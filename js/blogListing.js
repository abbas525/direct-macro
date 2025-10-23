async function getBlogs(endCursor = "", first = 12) {
    const query = `
      {
          
          posts(first: ${first}, after: "${endCursor}") {
            edges {
              node {
                 featuredImage {
                  node {
                    sourceUrl
                    }
                  }
                title
                uri
                slug
                author {
                  node {
                    name
                    description
                    avatar {
                      url
                    }
                  }
                }
                date
                excerpt
                categories {
                  edges {
                    node {
                      name
                      slug
                    }
                  }
                }
              }
            }
            pageInfo {
              endCursor
              hasNextPage
              hasPreviousPage
              startCursor
            }
              
          }
            categories {
              nodes {
               id
              name
              slug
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
  
      const data = await response.json();
      displayBlogPosts(data.data.posts);
   
      
      return data;
    } catch (error) {
      return undefined;
    }
  }
  
  function displayBlogPosts(data) {
    const postsContainer = document.getElementById("blogListing");
  //   postsContainer.innerHTML = "";
    posts = data.edges;
    
    posts.forEach((post) => {
      const category =  post.node.categories.edges[0].node.name;
      const { title, uri, slug, excerpt, date } = post.node;
      const { sourceUrl } = post.node.featuredImage.node;
      const formattedDate = date.split('T')[0]

       const row = 
       `
       <li class="grid-item wow animate__fadeIn">
                              <div class="blog-post bg-white box-shadow-medium border-radius-5px padding-3-half-rem-all xl-padding-2-half-rem-all">                                    
                                  <div class="blog-post-image">
                                      <div class="cover-background h-100 w-100" style="background-image: url('${sourceUrl}')"></div>
                                      <div class="blog-overlay-image bg-transparent-gradiant-black"></div>
                                  </div>
                                  <div class="post-details">
                                      <span class="blog-category alt-font border-color-medium-gray margin-6-half-rem-bottom">${category}</span>
                                      <a href="blog-masonry.html" class="post-date alt-font font-weight-500 text-small text-uppercase d-block">${formattedDate}</a>
                                      <a href="/blog/single.html?slug=${slug}" class="post-title alt-font text-large font-weight-600 text-dark-slate-blue text-uppercase d-block margin-15px-bottom w-95 sm-w-100">${title}</a>
                                      <a href="/blog/single.html?slug=${slug}" class="post-read alt-font font-weight-500 text-extra-small text-uppercase text-gradient-sky-blue-pink border-bottom border-gradient-sky-blue-pink d-inline-block">Continue reading</a>
                                  </div>
                              </div>
                          </li>
       `   
      postsContainer.innerHTML += row;
    });

    
  }
  
  getBlogs();
  