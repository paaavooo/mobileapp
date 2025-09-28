import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';

const Service: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Service</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">TabService</IonTitle>
          </IonToolbar>
        </IonHeader>

        {/* Add your service content here */}
        <p style={{ padding: "16px" }}>
          This is the Service page. You can add details about services here.
        </p>
      </IonContent>
    </IonPage>
  );
};

export default Service;
