import React from 'react'
import {FaFacebook, FaYoutube, FaInstagram} from 'react-icons/fa'
import { FooterContainer, FooterLinksContainer, FooterWrap, FooterLinksWrapper, FooterLinkItems, FooterLinkTitle, FooterLink, FooterLink1, SocialMedia, SocialMediaWrap, SocialIconLink, SocialIcons, SocialLogo, WebsiteRights } from './FooterElements'
import Icon from '../../images/logo-colour.png'

const Footer = () => {
  return (
    <>
<div>
    <FooterContainer>
        <FooterWrap>
            <FooterLinksContainer>
                <FooterLinksWrapper>
                    <FooterLinkItems>
                        <FooterLinkTitle> About  </FooterLinkTitle>
                            <FooterLink1 to="/">Home</FooterLink1>
                            <FooterLink1 to="/about">About</FooterLink1>
                            {/* <FooterLink to="/about">Our Sponsors</FooterLink>
                            <FooterLink to="/sponsors">Created By</FooterLink>  */}
                        </FooterLinkItems>
                        <FooterLinkItems>
                        <FooterLinkTitle> Contact  </FooterLinkTitle>
                            <FooterLink1 to="/contact">Contact Us</FooterLink1>
                            <FooterLink1 to="/events">Events</FooterLink1>
                           
                        </FooterLinkItems>
                </FooterLinksWrapper>
                <FooterLinksWrapper>
                <FooterLinkItems>
                        <FooterLinkTitle> Our Partners  </FooterLinkTitle>
                            <FooterLink href="https://thesausagemanneversleeps.com/" target="_blank" rel="noreferrer">The Sausage Man Never Sleeps</FooterLink>
                            <FooterLink href="https://www.vagabundbrauerei.com/" target="_blank" rel="noreferrer">Vagabund Brauerei</FooterLink>
                            <FooterLink href="https://www.instagram.com/mama.cafebar?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==">Mama Cafe Bar</FooterLink>
                       
                           
                        </FooterLinkItems>
                        <FooterLinkItems>
                        <FooterLinkTitle> Social Media  </FooterLinkTitle>
                            <FooterLink href="https://www.instagram.com/p/C7BeFkwt2Iy/" target="_blank" rel="noreferrer">Rock n Roll Pies Instagram</FooterLink>
                            
                            
                        </FooterLinkItems>
                </FooterLinksWrapper>
            </FooterLinksContainer>
            <SocialMedia>
                <SocialMediaWrap>
                    <SocialLogo to='/'><img src={Icon} alt="Rock and Roll Pies Logo" width="50%"/></SocialLogo>
                    <WebsiteRights>Rock n Roll Pies © {new Date().getFullYear()} All Rights Reserved</WebsiteRights>
                    <SocialIcons>
                        <SocialIconLink href="https://www.instagram.com/p/C7BeFkwt2Iy/" target="_blank" aria-label="Instagram">
                            <FaInstagram />
                        </SocialIconLink>
                       
                        <SocialIconLink href="/" target="_blank" aria-label="Youtube">
                            <FaYoutube />
                        </SocialIconLink>

                        <SocialIconLink href="https://www.instagram.com/p/C7BeFkwt2Iy/" target="_blank" aria-label="Instagram">
                            <FaInstagram />
                        </SocialIconLink>
                      
                    </SocialIcons>
                </SocialMediaWrap>
            </SocialMedia>
        </FooterWrap>
    </FooterContainer>
    </div>
    </>
  )
}

export default Footer