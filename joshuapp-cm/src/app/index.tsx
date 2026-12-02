import { StyleSheet, Text, View, Image, Pressable, Alert } from "react-native";

export default function HomeScreen() {
  const handlePress = () => {
    Alert.alert("Welcome", "Welcome to my User Profile ");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>User Profile</Text>
      <Image
        source={{
          uri: "https://i.pravatar.cc/300",
        }}
        style={styles.profileImage}
      />
      <Text style={styles.name}>Joshua Omang</Text>
      <Text style={styles.description}>BSIT</Text>
      <Text style={styles.description}>Third Year Student</Text>
      <Pressable style={styles.button} onPress={handlePress}>
        <Text style={styles.buttonText}>Say Hello</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
  },
  profileImage: {
    width: 130,
    height: 130,
    borderRadius: 65,
    marginBottom: 20,
  },
  name: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#333",
  },
  description: {
    fontSize: 18,
    color: "#333",
    marginTop: 5,
    textAlign: 'center',
  },
  button: {
    backgroundColor: "#ff04ab",
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 25,
    elevation: 100,
  },
  
buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 5,
    marginBottom: 5,
  },
}
)