import {
  Box,
  BoxProps,
  Button,
  FormGroup,
  H2,
  H5,
  Illustration,
  Input,
  Label,
  MadeWithLove,
  MessageBox,
  Text,
} from '@adminjs/design-system';
import { styled } from '@adminjs/design-system/styled-components';
import React from 'react';
import { useSelector } from 'react-redux';
import { useTranslation, ReduxState } from 'adminjs';
import { LoginTemplateAttributes } from 'node_modules/adminjs/types/src/frontend/login-template.js';

const Wrapper = styled(Box)<BoxProps>`
  align-items: center;
  justify-content: center;
  flex-direction: column;
  height: 100%;
`;

const StyledLogo = styled.img`
  max-width: 200px;
  margin: ${({ theme }) => theme.space.md} 0;
`;

const IllustrationsWrapper = styled(Box)<BoxProps>`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  & svg [stroke='#3B3552'] {
    stroke: rgba(255, 255, 255, 0.5);
  }
  & svg [fill='#3040D6'] {
    fill: rgba(255, 255, 255, 1);
  }
`;

export type LoginProps = {
  message?: string;
  action: string;
};

export function Login(): React.ReactElement {
  const appState = (window as unknown as { __APP_STATE__: LoginTemplateAttributes }).__APP_STATE__;
  const { action, errorMessage, authProvider } = appState;
  const { translateComponent, translateMessage } = useTranslation();
  const branding = useSelector((state: ReduxState) => state.branding);

  const authUrl = authProvider?.authUrl;

  console.log(appState);

  let messageForBox: string | null = null;
  if (errorMessage) {
    if (typeof errorMessage === 'string' && errorMessage.split(' ').length > 1) {
      messageForBox = errorMessage;
    } else {
      messageForBox = translateMessage(String(errorMessage));
    }
  }

  return (
    <Wrapper flex variant="grey" className="login__Wrapper">
      <Box bg="white" height="440px" flex boxShadow="login" width={[1, 2 / 3, 'auto']}>
        <Box
          bg="primary100"
          color="white"
          p="x3"
          width="380px"
          flexGrow={0}
          display={['none', 'none', 'block']}
          position="relative"
        >
          <H2 fontWeight="lighter">{translateComponent('Login.welcomeHeader')}</H2>
          <Text fontWeight="lighter" mt="default">
            {translateComponent('Login.welcomeMessage')}
          </Text>
          <IllustrationsWrapper p="xxl">
            <Box display="inline" mr="default">
              <Illustration variant="Planet" width={82} height={91} />
            </Box>
            <Box display="inline">
              <Illustration variant="Astronaut" width={82} height={91} />
            </Box>
            <Box display="inline" position="relative" top="-20px">
              <Illustration variant="FlagInCog" width={82} height={91} />
            </Box>
          </IllustrationsWrapper>
        </Box>
        <Box as="form" action={action} method="POST" p="x3" flexGrow={1} width={['100%', '100%', '480px']}>
          <H5 marginBottom="xxl">
            {branding.logo ? <StyledLogo src={branding.logo} alt={branding.companyName} /> : branding.companyName}
          </H5>
          {messageForBox && <MessageBox my="lg" message={messageForBox} variant="danger" />}
          {!authUrl && (
            <>
              <FormGroup>
                <Label required>{translateComponent('Login.properties.email')}</Label>
                <Input name="email" placeholder={translateComponent('Login.properties.email')} />
              </FormGroup>
              <FormGroup>
                <Label required>{translateComponent('Login.properties.password')}</Label>
                <Input
                  type="password"
                  name="password"
                  placeholder={translateComponent('Login.properties.password')}
                  autoComplete="new-password"
                />
              </FormGroup>
              <Text mt="xl" textAlign="center">
                <Button type="submit" variant="contained">
                  {translateComponent('Login.loginButton')}
                </Button>
              </Text>
            </>
          )}
          {authUrl && (
            <Box mt="xl">
              <Button
                type="button"
                size="lg"
                variant="primary"
                onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                  e.preventDefault(); // prevent form submission when this button is clicked
                  if (authUrl) {
                    window.location.href = authUrl;
                  }
                }}
                disabled={!authUrl}
              >
                Sign in with Keycloak
              </Button>
            </Box>
          )}
        </Box>
      </Box>
      {branding.withMadeWithLove ? (
        <Box mt="xxl">
          <MadeWithLove />
        </Box>
      ) : null}
    </Wrapper>
  );
}

export default Login;
