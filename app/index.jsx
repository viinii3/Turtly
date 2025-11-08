import { useRef, useState } from "react";
import { Image, StyleSheet, View } from "react-native";
import ActionButton from "../components/ActionButton";
import { IconPause, IconPlay } from "../components/Icons";
import Timer from "../components/Timer";
import TurtlyButton from "../components/TurtlyButton";

const pomodoro = [
  {
    id: 'focus',
    initialValue: 40 * 60,
    image: require('./fish.png'),
    display: 'Foco',
  },
  {
    id: 'long-pause',
    initialValue: 20 * 60,
    image: require('./shark.png'),
    display: 'Pausa Longa',
  },
  {
    id: 'short-pause',
    initialValue: 10 * 60,
    image: require('./turtle.png'),
    display: 'Pausa Curta',

  },
]

export default function Index() {

  const [timerType, setTimerType] = useState(pomodoro[0])
  const [timerRunning , setTimerRunnig] = useState(false)
  const [seconds, setSeconds] = useState(pomodoro[0].initialValue)
  const timeRef = useRef(null)

  const clear = () => {
    if (timeRef.current != null) {
      clearInterval(timeRef.current)
      timeRef.current = null
      setTimerRunnig(false)
    }
  }

  const toogleTimerType = (newTimerType) => {
    setTimerType(newTimerType)
    setSeconds(newTimerType.initialValue)
    clear()
  }

  const toogleTime = () => {
    if (timeRef.current) {
      clear()
      return
    }

    setTimerRunnig(true)

    const id = setInterval(() => {
      setSeconds(oldState => {
        if(oldState === 0){
          clear()
          return timerType.initialValue
        }
        return oldState -1
      })
    },1000)
    timeRef.current = id
  }

  return (
    <View style={styles.container}>
      <Image source={timerType.image} style={styles.image}/>
      <View style={styles.actions}>
        <View style={styles.context}>
          {pomodoro.map(p => (
            <ActionButton 
              key={p.id}
              active={ timerType.id === p.id }
              onPress={() => toogleTimerType(p)}
              display={p.display}
            />
          ))}
        </View>
        <Timer 
          totalseconds={seconds}
        />
        <TurtlyButton 
          title={timerRunning ? 'Pausar' : 'Começar'}
          icon={timerRunning ? <IconPause /> : <IconPlay />}
          onPress={toogleTime}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: '#052041ff',
    paddingLeft: 20,
    paddingRight: 20,
    gap: 40
  },

  actions: {
    padding: 24,
    backgroundColor: '#14448080',
    width: '90%',
    borderRadius: 32,
    borderWidth: 2,
    borderColor: '#144480',
    gap: 32
  }, 

  context:{
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center'
  },
})