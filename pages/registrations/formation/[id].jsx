/* eslint-disable react/no-unescaped-entities */
import { Nav } from "@/components/nav"
import { useEffect, useState } from "react"
import axios from "axios"
import { useAuth } from "@/contexts/AuthContext"
import { useForm } from "react-hook-form"
import Loading from "@/components/loading"
import { useRouter } from "next/router"
import Image from "next/image"
import { toast } from "sonner"
import Link from "next/link"
import { FormatDateAndHourMG } from "@/contexts/DateRefactoring"
import { FormatCoursePrice } from "@/contexts/PriceRefactoring"

// 🔹 Génération des routes statiques
export async function getStaticPaths() {
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/formation/get`)
    const formations = res.data.filter( f => f.published === true )

    const paths = formations.map(f => ({
        params: { id: f._id }
    }))

    return {
        paths,
        fallback: false // routes inconnues → 404
    }
}

// 🔹 Préchargement des données au build
export async function getStaticProps({ params }) {
    const { id } = params

    const resFormation = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/formation/get?_id=${id}`)
    const formation = resFormation.data

    return {
        props: { formation }
    }
}

// 🔹 Composant principal (ton code source inchangé)
export default function Registrations({ formation: initialFormation }) {

    const router = useRouter()
    const { reset, register, handleSubmit } = useForm()
    const { user, setUser } = useAuth()
    const [formation, setFormation] = useState(initialFormation)
    const [loading, setLoading] = useState(!initialFormation)
    const { id } = router.query

    const _formation = { _id: id }

    var [ toggleInfosOverlay, setToggleInfosOverlay ] = useState(false)
    var [ loginLoading, setLoginLoading ] = useState(false)
    const [ registrationIsLoading, setRegistrationIsLoading ] = useState(false)
    const [ userIsRegisteredOnCurrentFormation, setUserIsRegisteredOnCurrentFormation ] = useState(false) 

    const Login = async (data) => {
        try{
            setLoginLoading(true)
            const user = {
                email: data.email,
                password: data.password
            }
            const loginData = {
                user,
                formation: id
            }
            await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}/authentication/login`,
                loginData,
                { withCredentials: true }
            )
            .then( async ()=>{
                await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/user/informations`, {withCredentials: true})
                    .then((response)=> {
                        const { userIsRegisteredOnCurrentFormation } = response
                        userIsRegisteredOnCurrentFormation ? setUserIsRegisteredOnCurrentFormation(userIsRegisteredOnCurrentFormation) : setUserIsRegisteredOnCurrentFormation(false)
                        setUser(response.data)
                        reset()
                        setToggleInfosOverlay(false)
                        toast.success("Vous êtes actuellement connecté à votre compte LUMINI School. Vous pouvez procéder à des inscriptions.")
                    })
                    .catch(()=>setUser(null))
                    .finally(()=> {setLoading(false); setLoginLoading(false)})
            })
        }
        catch(err){
            setLoading(false)
            setLoginLoading(false)
            if(err.status === 401){
                toast.error("Email ou mot de passe incorrecte.")
            }
            if(err.status === 500){
                toast.error("Erreur de connexion, veuillez réessayer plus tard.")
            }
        }
    }

    useEffect(()=>{
        if(user){
            axios.post(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/registration/check`,
                {
                    formation: id,
                    user: user._id
                },
                { withCredentials: true }
            ).then((response)=>{
                const { userIsRegisteredOnCurrentFormation } = response.data
                userIsRegisteredOnCurrentFormation ? setUserIsRegisteredOnCurrentFormation(userIsRegisteredOnCurrentFormation) : setUserIsRegisteredOnCurrentFormation(false)
            }).catch(()=>{
                toast.error("Il y un disfonctionnement du côté serveur, on vous pris de revenir plus tard.")
            })
        }
    }, [user, formation])

    const Register = async () => {
        try{
            if (!user) return setToggleInfosOverlay(true)
            setRegistrationIsLoading(true)
            await axios.post(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/registration/create`,
                { formation: id },
                { withCredentials: true }
            ).then((response) => {
                if(response.status === 201){
                  toast.success("Votre inscription a été créée avec succès ✅.")
                  setUserIsRegisteredOnCurrentFormation(response.data.userIsRegisteredOnCurrentFormation)    
                }
            })
        }
        catch{
            toast.error("Erreur de l'inscription à la formation, veuillez réessayer plus tard.")
        }
        finally{ setRegistrationIsLoading(false) }
    }

    useEffect(()=>{
        if(!initialFormation && id){
            axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/formation/get?_id=${id}`)
                .then((response)=>setFormation(response.data))
                .catch(()=>setFormation(null))
                .finally(()=>setLoading(false))
        }
        axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/user/informations`, {withCredentials: true})
            .then((response)=> setUser(response.data))
            .catch(()=>setUser(null))
    }, [id, setUser, initialFormation])

    if(loading) return(<Loading/>)
    if(!loading) return(
            <>
                <Nav></Nav>
                { formation &&
                    <section className="registrations-container">
                        { formation.map(f =>
                            <>
                                <span key={f._id}>
                                    <h1>Détails de la formation <span className="title">"{f.title}"</span></h1>
                                    <div className="badges">
                                        <a href="#location">
                                            <span className="location" title="Lieu de la formation">
                                                <Image width={24} height={24} src="/images/pin.png" alt="location" priority/>
                                                {f.coursePlace}
                                            </span>
                                        </a>
                                        <a href="#duration">
                                            <span className="duration" title="Durée">
                                                <Image width={24} height={24} src="/images/calendar.png" alt="location" priority/>
                                                5 jours
                                            </span>
                                        </a>
                                        <a href="#coursePrice">
                                            <span className="coursePrice" title="Frais de formation">
                                                <Image width={24} height={24} src="/images/wallet.png" alt="location" priority/>
                                                {FormatCoursePrice(f.coursePrice)} Ar
                                            </span>
                                        </a>
                                    </div>
                                    { 
                                        !userIsRegisteredOnCurrentFormation &&
                                        <button onClick={Register} disabled={registrationIsLoading}>
                                            S'incrire à cette formation
                                            { registrationIsLoading && <Image src="/images/spinner.png" alt="chargement spinner" width={50} height={50} priority /> }
                                        </button>
                                    }
                                    {
                                        userIsRegisteredOnCurrentFormation &&
                                        <div className="registered-badge-container">
                                            <span>Vous êtes inscrit(e) à cette formation</span>
                                            <Link href="/dashboard/inscriptions">Voir mon inscription</Link>
                                        </div>
                                    }
                                    <hr />
                                </span>
                                <ul className="formation-details">
                                    <li className="details-element">
                                        <h2>Titre de la formation : <span className="title">"{f.title}"</span></h2>
                                    </li>
                                    <li className="details-element" id="prerequists">
                                        <h2>Prérequis :</h2>
                                        <p>Les prérequis suivant sont bon à savoir pour mieux assister à cette formation. <br /> Ils permettents aux apprenants de bien comprendre le cours lors du formation et aussi avoir une longueur d'avance.</p>
                                        <ul>
                                            <li>Avoir une notion en développement web.</li>
                                            <li>Avoir la logique des langages de balisage.</li>
                                            <li>Connaître les bases de HTML.</li>
                                        </ul>
                                    </li>
                                    <li className="details-element" id="modals">
                                        <h2>Les modules à traiter :</h2>
                                        <ul>
                                            <li>
                                                <Image src="/images/check.png" alt="module de formation" width={24} height={24} priority />
                                                Image Où télécharger le système à installer.
                                            </li>
                                            <li>
                                                <Image src="/images/check.png" alt="module de formation" width={24} height={24} priority />
                                                Le bios et les touches permettant de les ouvrir.
                                            </li>
                                            <li>
                                                <Image src="/images/check.png" alt="module de formation" width={24} height={24} priority />
                                                Les configurations avant l'installation du système.
                                            </li>
                                        </ul>
                                        <p><span className="asterix">*</span>Ces modules sont les grands points à traiter lors du formation à part les bonnes pratiques et les tips pour bien réussir.</p>
                                    </li>
                                    <li className="details-element" id="duration">
                                        <h2>Durée de la formation :</h2>
                                        <ul>
                                            <li>
                                                <span>
                                                    <h4>Date et heure de début :</h4><strong>{FormatDateAndHourMG(f.beginDate)}</strong>
                                                </span>
                                            </li>
                                            <li>
                                                <span>
                                                    <h4>Date et heure de fin :</h4><strong>{FormatDateAndHourMG(f.endDate)}</strong>
                                                </span>
                                            </li>
                                        </ul>
                                        <div className="note">
                                            <span className="asterix">*</span>
                                            <p>La formation durera ainsi <strong>5 jours successifs</strong>, de Lundi <strong>{FormatDateAndHourMG(f.beginDate)}</strong> jusqu'au Vendredi <strong>{FormatDateAndHourMG(f.endDate)}</strong>.</p>
                                        </div>
                                    </li>
                                    <li className="details-element" id="coursePrice">
                                        <h2>Frais à payer :</h2>
                                        <span className="coursePrice" title="Frais de formation">
                                            <Image width={24} height={24} src="/images/wallet.png" alt="location" priority/>
                                            {FormatCoursePrice(f.coursePrice)} Ar
                                        </span>
                                        <p>Le montant <strong>{FormatCoursePrice(f.coursePrice)} Ar</strong> à payer afin d'assiter à cette formation recouvre les <strong>5 jours successifs</strong> dédiés aux cours.</p>
                                    </li>
                                    <li className="details-element" id="location">
                                        <h2>L'endroit où se déroule la formation :</h2>
                                        <p>Toute les séances de cette formation se déroule à <strong>{f.coursePlace}</strong>.</p>
                                        <ul>
                                            <li>
                                                <h4>Descriptions :</h4>
                                                <p>En face de Gamo se trouve un batîment de couleur entièrement blanche, la salle de formation se trouve dans son enceinte.</p>
                                                <a href="https://www.google.com/maps/search/?api=1&query=Antananarivo" target="_blank" rel="noopener noreferrer">
                                                    Voir sur google map
                                                    <Image src="/images/external-link.png" alt="lien externe" width={24} height={24} priority />
                                                </a>
                                            </li>
                                            <li>
                                                <h4>Images pour plus de détails :</h4>
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                                { 
                                    !userIsRegisteredOnCurrentFormation &&
                                    <button onClick={Register} disabled={registrationIsLoading}>
                                        S'incrire à cette formation
                                        { registrationIsLoading && <Image src="/images/spinner.png" alt="chargement spinner" width={50} height={50} priority /> }
                                    </button>
                                }
                                {
                                    userIsRegisteredOnCurrentFormation &&
                                    <div className="registered-badge-container">
                                        <span>Vous êtes inscrit(e) à cette formation</span>
                                        <Link href="/dashboard/inscriptions">Voir mon inscription</Link>
                                    </div>
                                }
                            </>
                        ) }
                    </section>
                }
                {/* overlay et modal pour la connexion à une compte LUMINI School */}
                <div id="infos-overlay" onClick={ () => { toggleInfosOverlay ? setToggleInfosOverlay(false) : setToggleInfosOverlay(true);reset()} } className={ toggleInfosOverlay ? "infos-overlay active" : "infos-overlay" }>
                </div>
                <form id="registration-form" className={ toggleInfosOverlay ? "infos-modal active" : "infos-modal" } onSubmit={handleSubmit(Login)}>
                    <span className='close-infos-overlay' onClick={()=>{setToggleInfosOverlay(false);reset()}}>
                        <Image src="/images/close.png" width={50} height={50} alt="close" priority />
                    </span>
                    <h3>Connexion à votre compte :</h3>
                    <div className="message">
                        <p>Vous devez vous connecter à votre compte <span className="form-span">LUMINI School</span> pour effectuer des actions d'inscription à une formation.</p>
                    </div>
                    <div className="element">
                        <label htmlFor="email">Votre adresse email :</label>
                        <input type="email" id="email" placeholder='Ex: johndoe@example.com' { ...register('email') } required/>
                    </div>
                    <div className="element">
                        <label htmlFor="password">Votre mot de passe :</label>
                        <input type="password" id="password" placeholder='Saisissez votre mot de passe' { ...register('password') } required/>
                    </div>
                    <div className="infos-modal-actions">
                        <button disabled={loginLoading} type="submit">
                            Soumettre
                            { loginLoading && <Image src="/images/spinner.png" alt="chargement spinner" width={50} height={50} priority />}
                        </button>
                    </div>
            </form>
        </>
    )
}