import { gql } from 'graphql-request';
import { GRAPHQL_FRAGMENTS, GRAPHQL_ABOUT_FRAGMENTS } from './fragments';

export const GRAPHQL_GET_BASE = gql`
  ${GRAPHQL_ABOUT_FRAGMENTS}

  query GET_BASE {
    base {
      id: documentId
      blogName
      blogDescription
      logoText
      logoUrl
      logoNewTab
      logo {
        ...image
      }
      header {
        menuLink {
          id
          text
          link
          newTab
        }
      }
      footer {
        street
        number
        neighborhood
        city
        state
        cep
        location
        instagram: footerMediaInstagram {
          user
          url
        }
        linkedin: footerMediaLinkedin {
          user
          url
        }
        phone: footerPhone {
          phone
          owner
        }
        email: footerEmail {
          email
        }
      }
    }
  }
`;

export const GRAPHQL_GET_HOME = gql`
  ${GRAPHQL_FRAGMENTS}

  query GET_HOME($sort: [String] = ["createdAt:asc"]) {
    base {
      id: documentId
      blogName
      blogDescription
      logoText
      logoUrl
      logoNewTab
      logo {
        ...image
      }
      header {
        menuLink {
          id
          text
          link
          newTab
        }
      }
      footer {
        street
        number
        neighborhood
        city
        state
        cep
        location
        instagram: footerMediaInstagram {
          user
          url
        }
        linkedin: footerMediaLinkedin {
          user
          url
        }
        phone: footerPhone {
          phone
          owner
        }
        email: footerEmail {
          email
        }
      }
    }
    home {
      carousel {
        id
        srcImg: imgSrc {
          ...image
        }
        imgAlt
        heading
        paragraph
      }
      specialty {
        title
        content
        linkSpecialty {
          specialty
          content
        }
      }
    }
    posts(pagination: { limit: 3 }, sort: $sort) {
      id: documentId
      title
      slug
      content
      allowComments
      created_at: createdAt
      ...cover
      ...authorPost
      ...categoryPost
      ...tags
    }
  }
`;

export const GRAPHQL_GET_ABOUT = gql`
  ${GRAPHQL_ABOUT_FRAGMENTS}

  query GET_ABOUT {
    base {
      id: documentId
      blogName
      blogDescription
      logoText
      logoUrl
      logoNewTab
      logo {
        ...image
      }
      header {
        menuLink {
          id
          text
          link
          newTab
        }
      }
      footer {
        street
        number
        neighborhood
        city
        state
        cep
        location
        instagram: footerMediaInstagram {
          user
          url
        }
        linkedin: footerMediaLinkedin {
          user
          url
        }
        phone: footerPhone {
          phone
          owner
        }
        email: footerEmail {
          email
        }
      }
    }
    about {
      title
      content
      cover {
        ...image
      }
    }
  }
`;

export const GRAPHQL_GET_POSTS = gql`
  ${GRAPHQL_FRAGMENTS}

  query GET_POSTS(
    $categorySlug: String
    $postSlug: String
    $authorSlug: String
    $tagSlug: String
    $sort: [String] = ["createdAt:desc"]
  ) {
    base {
      id: documentId
      blogName
      blogDescription
      logoText
      logoUrl
      logoNewTab
      logo {
        ...image
      }
      header {
        menuLink {
          id
          text
          link
          newTab
        }
      }
      footer {
        street
        number
        neighborhood
        city
        state
        cep
        location
        instagram: footerMediaInstagram {
          user
          url
        }
        linkedin: footerMediaLinkedin {
          user
          url
        }
        phone: footerPhone {
          phone
          owner
        }
        email: footerEmail {
          email
        }
      }
    }
    posts(
      sort: $sort
      filters: {
        slug: { eq: $postSlug }
        category: { slug: { eq: $categorySlug } }
        author: { slug: { eq: $authorSlug } }
        tags: { slug: { eq: $tagSlug } }
      }
    ) {
      id: documentId
      title
      slug
      content
      allowComments
      created_at: createdAt
      ...cover
      ...authorPost
      ...categoryPost
      ...tags
    }
    postsTotal: posts {
      id: documentId
      ...authorPost
      ...categoryPost
      ...tags
    }
    categories {
      ...category
    }
    authors {
      ...author
    }
    tags {
      ...tag
    }
  }
`;
