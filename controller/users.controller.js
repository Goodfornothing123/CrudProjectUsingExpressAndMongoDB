const Student =require('../models/students-model')

const displayAllContacts= async(req,res)=>{
    const students=await Student.find()
    res.render("home",{students})
}
const displaySingleData= async(req,res)=>{
    const student=await Student.findOne({_id:req.params.id})
    res.render("show-student",{student})
}

const displayForm=(req,res)=>{
    res.render("add-student")
}

const saveData=async(req,res)=>{
    await Student.create(req.body)
    res.redirect("/")
}

const updatePage=async(req,res)=>{
    const student=await Student.findById(req.params.id)
    res.render("update-student",{student})
}

const updateData=async(req,res)=>{
    await Student.findByIdAndUpdate(req.params.id,req.body)
    res.redirect("/")
}

const deleteData=async(req,res)=>{
    await Student.findByIdAndDelete({_id:req.params.id})
    res.redirect("/")
}
module.exports = {
    displayAllContacts,
    displaySingleData,
    displayForm,
    saveData,
    updatePage,
    updateData,
    deleteData
}