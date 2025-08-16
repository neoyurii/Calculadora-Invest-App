import { StyleSheet, Text, View } from "react-native";
import { Calculator } from "lucide-react-native";

export default function Logo(){
    return(
        <View style={styles.container}>
            <Calculator color="#00FF00" size={36}/>
            <Text style={styles.nameApp}>Calculadora Invest</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    nameApp:{
        fontSize: 20,
        fontWeight: "bold",
        letterSpacing: 1.5
    }
})