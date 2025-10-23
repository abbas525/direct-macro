async function getRecent(endCursor = "", first = 3) {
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
      //   `${"https://resources.componentprice.com/graphql"}?query=${query}`,
      `${"https://wp.directmacro.com/graphql"}?query=${query}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
  
      const data = await response.json();
      displayRecentPosts(data.data.posts);
     
      console.log('recent:', data);
      return data;
    } catch (error) {
      return undefined;
    }
  }

  function displayRecentPosts(data) {
    //recent posts
    posts = data.edges;
    const recentContainer = document.getElementById('sidebar-posts');
    
    recentContainer.innerHTML = '';
    posts.slice(0,3).forEach((post) => {
      const { title, uri, slug, excerpt } = post.node;
      const { sourceUrl } = post.node.featuredImage.node;
      const recentPost = 
      `
       <li class="d-flex wow animate__fadeIn" data-wow-delay="0.2s">
                                    <figure class="flex-shrink-0">
                                        <a href="/blog/single.html?slug=${slug}"><img src="${sourceUrl || 'https://via.placeholder.com/800x560'}" alt=""></a>
                                    </figure>
                                    <div class="media-body flex-grow-1">
                                        <a href="/blog/single.html?slug=${slug}" class="font-weight-500 text-extra-dark-gray d-inline-block margin-five-bottom md-margin-two-bottom">${title}</a>
                                    </div>
                                </li>
      `
      recentContainer.innerHTML += recentPost;
    })
  }

  getRecent()