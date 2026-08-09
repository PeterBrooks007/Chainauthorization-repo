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

import HeroImg from "../../assets/mockup_images/iPhone_Mockup_doubleWhite.png";
import HeroImgmobile from "../../assets/mockup_images/device-mobile-branch-uk.png";

import logo from "../../assets/favicon_logo.png";

import HeroBackgroundImage from "../../assets/top-banner.M5l6obsU-M5l6obsU.jpg";
import icon1 from "../../assets/migration-BolBlrpf.png";
import icon2 from "../../assets/rectification-Deoz-mu6.png";
import icon3 from "../../assets/synchronization-Dekv2tD8.png";

import { motion } from "framer-motion";
import ConnectWalletModal from "../../components/drawers/ConnectWalletModal";
import { useState } from "react";

const MotionBox = motion(Box);
const MotionTypography = motion(Typography);

const HomeMobile = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const FADE_DOWN_ANIMATION_VARIANTS = {
    hidden: { opacity: 0, y: -10 },
    show: { opacity: 1, y: 0, transition: { type: "spring" } },
  };

  const [openMenu, setOpenMenu] = useState(false);

  const handleCloseMenu = () => {
    setOpenMenu(false);
  };

  const handleOpenMenu = () => {
    setOpenMenu(true);
  };

  return (
    <Box
    // display={"flex"}
    // flexDirection={"column"}
    // height={"calc(100vh - 60px)"}
    // height={{ xs: `${size.height}px`, md: `${size.height}px` }}
    // overflow={"scroll"}
    >
      <Box
        display={"flex"}
        width={"100%"}
        height={"calc(100vh - 260px)"}
        justifyContent={"center"}
        gap={2}
        flexDirection={{ xs: "column", md: "row" }}
        alignContent={"center"}
        margin={isMobile ? "0px 0px" : "0px 16px"}
        // pt={10}
        px={1}
        sx={{
          backgroundImage: ` linear-gradient(
        rgba(7, 11, 20, 0.65),
        rgba(7, 11, 20, 0.65)
      ), url(${HeroBackgroundImage})`,
          backgroundSize: "cover", // Ensures the image covers the entire Box
          backgroundPosition: {
            xs: "center", // 100px from the left and vertically centered on small screens
            md: "center", // Fully centered for medium screens and larger
          },
          backgroundRepeat: "no-repeat", // Prevents the image from repeating
        }}

        // border={"2px solid green"}
      >
        <MotionBox
          flex={"50%"}
          display={"flex"}
          flexDirection={"column"}
          alignItems={isMobile ? "center" : "flex-start"}
          justifyContent={"center"}
          gap={1}
          mb={5}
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
          <Stack
            direction={"row"}
            alignItems={"center"}
            spacing={1}
            justifyContent={"center"}
            width={"100%"}
          >
            <Box>
              <img src={logo} alt="logo" width={isMobile ? "50px" : "120px"} />
            </Box>
            <MotionTypography
              variant={isMobile ? "h4" : "h1"}
              sx={{ textShadow: "1px 0px 8px black" }}
              textAlign={isMobile ? "center" : "left"}
              variants={FADE_DOWN_ANIMATION_VARIANTS}
              color={"white"}
              fontWeight={900}
              fontSize={isMobile ? "32px" : "60px"}
            >
              Chainconnect
            </MotionTypography>
          </Stack>

          <MotionTypography
            variant={isMobile ? "h6" : "h3"}
            sx={{ textShadow: "0px 0px 4px black" }}
            textAlign={isMobile ? "center" : "center"}
            variants={FADE_DOWN_ANIMATION_VARIANTS}
            fontWeight={500}
            mt={2}
            mx={2}
            color={"lightgray"}
            fontSize={isMobile ? "18px" : "60px"}
          >
            Ignite your adventure with strategy and mystery on the blockchain.
            Experience a trusted platform for wallet verification, ensuring
            security and integrity for your digital assets
          </MotionTypography>

          <Button
            variant="contained"
            color="primary"
            sx={{
              borderRadius: "30px",
              p: "15px 20px",
              mt: 2,
              backgroundColor: "green",
              color: "white",
              fontWeight: "700",
              fontSize: isMobile ? "18px" : "32px",
            }}
            fullWidth
            onClick={(event) => {
              event.stopPropagation();
              handleOpenMenu();
            }}
          >
            Validate
          </Button>

          <Stack
            direction={"row"}
            alignItems={"center"}
            spacing={isMobile ? 1 : 2}
            mt={1}
            justifyContent={"center"}
            width={"100%"}
          ></Stack>
        </MotionBox>
      </Box>

      <MotionBox
        display={"flex"}
        justifyContent={"center"}
        gap={2}
        mt={10}
        mb={5}
        mx={4}
        variants={FADE_DOWN_ANIMATION_VARIANTS}
      >
        <Stack
          direction={"column"}
          alignItems={"center"}
          justifyContent={"center"}
          spacing={1}
        >
          <Typography
            variant="h4"
          >
            Choose an Option
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: "gray" }}
            textAlign={"center"}
          >
            Easily connect your wallet by selecting any option below.
          </Typography>
        </Stack>
      </MotionBox>

      <Divider sx={{ border: "2px solid gray", width: "100%" }} />

      <Stack
        direction={"column"}
        alignItems={"center"}
        justifyContent={"center"}
        spacing={3}
        mt={5}
        mb={5}
        px={2}
      >
        <Stack
          direction={"row"}
          alignItems={"center"}
          justifyContent={"center"}
          spacing={5}
          width={"100%"}
          height={"120px"}
          bgcolor={"#081b29"}
          borderRadius={2}
          p={2}
          px={4}
        >
          <Box>
            <img src={icon1} alt="" width={50} />
          </Box>
          <Stack>
            <Typography variant="h6" color={"lightgray"}>
              Migration
            </Typography>
            <Typography variant="body1" color={"gray"}>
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
          height={"120px"}
          bgcolor={"#081b29"}
          borderRadius={2}
          p={2}
          px={4}
        >
          <Box>
            <img src={icon2} alt="" width={50} />
          </Box>
          <Stack>
            <Typography variant="h6" color={"lightgray"}>
              Rectification
            </Typography>
            <Typography variant="body1" color={"gray"}>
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
          height={"120px"}
          bgcolor={"#081b29"}
          borderRadius={2}
          p={2}
          px={4}
        >
          <Box>
            <img src={icon3} alt="" width={50} />
          </Box>
          <Stack>
            <Typography variant="h6" color={"lightgray"}>
              Synchronization
            </Typography>
            <Typography variant="body1" color={"gray"}>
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

export default HomeMobile;
