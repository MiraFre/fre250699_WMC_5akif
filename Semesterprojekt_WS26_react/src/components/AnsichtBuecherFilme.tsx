import Suchzeile from './Suchzeile'
import WerkListe from './WerkListe'
import WerkDetail from './WerkDetail'
import type { Werk } from '../types'

type Props = {
  werke: Werk[]
}

function AnsichtBuecherFilme({ werke }: Props) {
  return (
    <section className="ansicht">
      <h2>Bücher/Filme</h2>
      <Suchzeile />
      <WerkListe werke={werke} />
      <WerkDetail werk={werke[0]} />
    </section>
  )
}

export default AnsichtBuecherFilme
