import * as React from "react";
import { StyleSheet, Image } from "react-native";
import logo from "../assets/snack-icon.png"; // ✅ import image like a normal module

const styles = StyleSheet.create({
  logo: {
    width: 200,
    height: 200,
    alignSelf: "center",
  },
});

const Logo = () => {
  return <Image style={styles.logo} source={{ uri: logo }} />;
};

export default Logo;
