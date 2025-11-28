import React , {useState} from "react";
import { View , Text} from "react-native";

export function useForm(initialValues , validateOnChange = false , validate){

  const [values , setValues] = useState(initialValues);
  const [errors, setErrors] = useState({})

  const handleInputChange = (name , value) =>{

    setValues({
      ...values,
      [name]: value
    })

    if(validateOnChange){
      validate({[name]:value})
    }
  }

  const resetForm = ()=>{
    setValues(initialValues)
    setErrors({})
  }

  return{
    values,
    setValues,
    errors,
    setErrors,
    resetForm,
    handleInputChange
  }

}

export function Form(props) {
  const {children , ...other} = props

  return(
    <View> {props.children}</View>
  )
}
