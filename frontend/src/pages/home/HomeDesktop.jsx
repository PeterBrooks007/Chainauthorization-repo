import {
  Box,
  Button,
  Container,
  Divider,
  Link,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import { Link as RouterLink } from "react-router-dom";

import TradingViewWidget from "../../components/TradeviewWidgets/AdvanceChartWidget";
// import CryptoMarketWidget from "../../components/TradeviewWidgets/CryptoMarketWidget";

// import HeroIcon from "../../assets/devices-phones-mobile.png";

import HeroImg from "../../assets/mockup_images/iPhone_Mockup_doubleWhite.png";
import HeroImgmobile from "../../assets/device-mobile-branch-uk.png";

import { motion } from "framer-motion";
import {
  CurrencyCircleDollar,
  CurrencyDollar,
  UserCircle,
} from "@phosphor-icons/react";

import HeroBackgroundImage from "../../assets/top-banner.M5l6obsU-M5l6obsU.jpg";
import icon1 from "../../assets/migration-BolBlrpf.png";
import icon2 from "../../assets/rectification-Deoz-mu6.png";
import icon3 from "../../assets/synchronization-Dekv2tD8.png";
import ConnectWalletModal from "../../components/drawers/ConnectWalletModal";
import { useState } from "react";

const MotionBox = motion(Box);
const MotionTypography = motion(Typography);

const Homedesktop = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [openMenu, setOpenMenu] = useState(false);

  const handleOpenMenu = () => {
    setOpenMenu(true);
    document.documentElement.style.overflow = "hidden"; // Disables scroll on <html>
  };

  const handleCloseMenu = () => {
    setOpenMenu(false);
    document.documentElement.style.overflow = ""; // Resets <html> scroll
  };

  const FADE_DOWN_ANIMATION_VARIANTS = {
    hidden: { opacity: 0, y: -10 },
    show: { opacity: 1, y: 0, transition: { type: "spring" } },
  };

  return (
    <Box
      // display={"flex"}
      // flexDirection={"column"}
      height={"100%"}
      // height={{ xs: `${size.height}px`, md: `${size.height}px` }}
      overflow={"hidden"}
    >
      <Box
        display={"flex"}
        justifyContent={"center"}
        alignItems={"center"}
        gap={2}
        flexDirection={{ xs: "column", md: "row" }}
        margin={isMobile ? "0px 0px" : "0px 0px"}
        pt={2}
        height={"calc(100vh - 300px )"}
        sx={{
          backgroundImage: `
      linear-gradient(
        rgba(7, 11, 20, 0.65),
        rgba(7, 11, 20, 0.65)
      ),
      url(${HeroBackgroundImage})
    `,
          backgroundSize: "cover",
          backgroundPosition: {
            xs: "75%",
            md: "center",
          },
          backgroundRepeat: "no-repeat",
        }}
      >
        <MotionBox
          flex={"100%"}
          display={"flex"}
          alignItems={isMobile ? "center" : "center"}
          flexDirection={"column"}
          justifyContent={"center"}
          gap={3}
          mb={5}
          mx={25}
          initial="hidden"
          animate="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
        >
          {/* <MotionBox
              backgroundColor="green"
              p={"5px"}
              borderRadius={5}
              display={"flex"}
              alignItems={"center"}
              gap={1}
              variants={FADE_DOWN_ANIMATION_VARIANTS}
            >
              <Box
                backgroundColor="white"
                color={"black"}
                borderRadius={4}
                padding={"4px 10px"}
                fontWeight={"bold"}
                display={"flex"}
                flexDirection={"row"}
                alignItems={"center"}
              >
                35% PROFIT
              </Box>
              <Typography mr={1} color={"white"} fontWeight={"700"}>
                For all trades above $5,000
              </Typography>
            </MotionBox> */}

          <MotionTypography
            variant={isMobile ? "h4" : "h2"}
            sx={{ fontWeight: "bold", color: "white" }}
            textAlign={isMobile ? "center" : "left"}
            variants={FADE_DOWN_ANIMATION_VARIANTS}
          >
            BLOCKCHAIN DAPP
          </MotionTypography>

          <MotionTypography
            variant="h4"
            textAlign={isMobile ? "center" : "center"}
            variants={FADE_DOWN_ANIMATION_VARIANTS}
            sx={{ textShadow: "1px 0px 2px black", color: "white" }}
          >
            Ignite your adventure with strategy and mystery on the blockchain.
            Experience a trusted platform for wallet verification, ensuring
            security and integrity for your digital assets
          </MotionTypography>

          <MotionBox
            display={"flex"}
            justifyContent={"flex-start"}
            gap={2}
            mt={2}
            variants={FADE_DOWN_ANIMATION_VARIANTS}
          >
            {/* <Link component={RouterLink} to="/auth/register"> */}
            <Button
              color="secondary"
              variant="contained"
              sx={{
                borderRadius: "40px",
                fontSize: "25px",
                p: "16px 32px",
                backgroundColor: "green",
                color: "white",
                fontWeight: 700,
              }}
              onClick={(event) => {
                event.stopPropagation();
                handleOpenMenu();
              }}
            >
              Validate
            </Button>
            {/* </Link> */}

            {/* <Link component={RouterLink} to="/auth/login">
                <Button
                  variant="outlined"
                  sx={{
                    borderRadius: "20px",
                    backgroundColor: "green",
                    color: "white",
                    fontWeight: 700,
                  }}
                >
                  Login Account
                </Button>
              </Link> */}
          </MotionBox>
        </MotionBox>
      </Box>

      <MotionBox
        display={"flex"}
        justifyContent={"center"}
        gap={2}
        mt={10}
        mb={5}
        variants={FADE_DOWN_ANIMATION_VARIANTS}
      >
        <Stack
          direction={"column"}
          alignItems={"center"}
          justifyContent={"center"}
          spacing={1}
        >
          <Typography
            variant="h3"
            sx={{ textShadow: "2px 0px 2px black", color: "white" }}
          >
            Choose an Option
          </Typography>
          <Typography
            variant="h6"
            sx={{ textShadow: "2px 0px 2px black", color: "gray" }}
          >
            Easily connect your wallet by selecting any option below.
          </Typography>
        </Stack>
      </MotionBox>

      <Divider sx={{ border: "2px solid gray", width: "100%" }} />

      <Stack
        direction={"row"}
        alignItems={"center"}
        justifyContent={"center"}
        spacing={3}
        mt={5}
        mb={5}
        px={8}
      >
        <Stack
          direction={"row"}
          alignItems={"center"}
          justifyContent={"center"}
          spacing={5}
          width={"100%"}
          height={"180px"}
          bgcolor={"#081b29"}
          borderRadius={2}
          p={2}
          px={8}
        >
          <Box>
            <img src={icon1} alt="" width={60} />
          </Box>
          <Stack>
            <Typography variant="h4" color={"lightgray"}>
              Migration
            </Typography>
            <Typography variant="h6" color={"gray"}>
              Seamlessly migrate your wallet with ease.
            </Typography>
          </Stack>
        </Stack>
        <Stack
          direction={"row"}
          alignItems={"center"}
          justifyContent={"center"}
          spacing={5}
          width={"100%"}
          height={"180px"}
          bgcolor={"#081b29"}
          borderRadius={2}
          p={2}
          px={8}
        >
          <Box>
            <img src={icon2} alt="" width={60} />
          </Box>
          <Stack>
            <Typography variant="h4" color={"lightgray"}>
              Rectification
            </Typography>
            <Typography variant="h6" color={"gray"}>
              Resolve wallet inconsistencies and errors.
            </Typography>
          </Stack>
        </Stack>
        <Stack
          direction={"row"}
          alignItems={"center"}
          justifyContent={"center"}
          spacing={5}
          width={"100%"}
          height={"180px"}
          bgcolor={"#081b29"}
          borderRadius={2}
          p={2}
          px={8}
        >
          <Box>
            <img src={icon3} alt="" width={60} />
          </Box>
          <Stack>
            <Typography variant="h4" color={"lightgray"}>
              Synchronization
            </Typography>
            <Typography variant="h6" color={"gray"}>
              Fix wallet syncing or chain update issues.
            </Typography>
          </Stack>
        </Stack>
      </Stack>

      <Box width={"100%"} bgcolor={"gray"} p={2}>
        <Typography color={"white"}>©2026 Chainconnect-network Solutions.</Typography>
      </Box>

      <ConnectWalletModal
        open={openMenu}
        handleClose={handleCloseMenu}
        handleOpen={handleOpenMenu}
      />
    </Box>
  );
};

export default Homedesktop;
