import { Ionicons } from "@expo/vector-icons"
import { Tabs } from "expo-router"
export default function TabsLayout() { 
return(         
     <Tabs screenOptions={{
        tabBarActiveTintColor: "#219f6f3",
        headerShown: true,
        headerStyle: {
            backgroundColor: "#219f6f3"},

     }}>  
        <Tabs.Screen
        name= " index "
         options={{
            title: "Timeline",
             tabBarIcon: ({color, size}) => (
                <Ionicons name = "home" size={size} color={color}/>
             )}}/> 
            <Tabs.Screen
             name= " profile"
              options={{
                title: "Perfil",
                tabBarIcon: ({color,size}) =>(
                    <Ionicons name="person" size={size} color={color}/>
                )}}
                /> 
                    </Tabs> 
    ) }
