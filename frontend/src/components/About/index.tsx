import * as Styled from './styles';
//import Image from 'next/image';

import { Whatsapp } from '@styled-icons/boxicons-logos/Whatsapp';
import { EmailOutline as Email } from '@styled-icons/evaicons-outline/EmailOutline';
import { InstagramAlt as Insta } from '@styled-icons/boxicons-logos/InstagramAlt';

import { Heading } from 'components/Heading';

import { AboutProps } from './type';

export const About = ({
  title,
  content,
  cover,
  phone,
  email,
  instagram,
}: AboutProps) => {
  const target = '_blank';

  return (
    <>
      <Styled.Container fluid>
        <Styled.Row>
          <Styled.Col md={6}>
            {/*  Tentar jogar o título no meio, e fazer um efeito abaixo dele */}
            <Styled.TitleContainer>
              <Heading size="small" as="h2" colorDark={false}>
                {title}
              </Heading>
            </Styled.TitleContainer>
            <Styled.Paragraph dangerouslySetInnerHTML={{ __html: content }} />
          </Styled.Col>
          <Styled.Col md={6}>
            <img
              src={cover.srcImg}
              alt={cover.alternativeText ? cover.alternativeText : title}
            />
          </Styled.Col>
        </Styled.Row>
      </Styled.Container>

      <Styled.Container fluid className="aboutFooter">
        <Styled.Row>
          <Styled.Col md={4}>
            <Heading size="small" as="h4" colorDark={false}>
              Instagram
            </Heading>
            {instagram.map((i) => (
              <Styled.LinkSocial
                key={i.user}
                href={i.url}
                target={target}
                rel="noopener noreferrer"
              >
                <Insta aria-label="Instagram" /> {i.user}
              </Styled.LinkSocial>
            ))}
          </Styled.Col>
          <Styled.Col md={4}>
            <Heading size="small" as="h4" colorDark={false}>
              Telefone
            </Heading>
            {phone.map((p) => {
              const replaceOwner = p.owner.replace(' ', '%20');
              const replacePhone = p.phone.replace(
                /\((\d{2})\)\s\d(\d{4})-(\d{4})/g,
                '$1$2$3',
              );
              const url = `https://api.whatsapp.com/send?phone=55${replacePhone}&text=Olá,%20${replaceOwner}`;
              return (
                <Styled.LinkSocial
                  key={p.phone}
                  href={url}
                  target={target}
                  rel="noopener noreferrer"
                >
                  <Whatsapp aria-label="Whatsapp" /> {p.phone}
                </Styled.LinkSocial>
              );
            })}
          </Styled.Col>
          <Styled.Col md={4}>
            <Heading size="small" as="h4" colorDark={false}>
              Email
            </Heading>
            {email.map((e, index) => {
              const key = `${index}-${e.email}`;
              const url = `mailto:${e.email}`;
              return (
                <Styled.LinkSocial
                  key={key}
                  href={url}
                  target={target}
                  rel="noopener noreferrer"
                >
                  <Email aria-label="Email" /> {e.email}
                </Styled.LinkSocial>
              );
            })}
          </Styled.Col>
        </Styled.Row>
      </Styled.Container>
    </>
  );
};
