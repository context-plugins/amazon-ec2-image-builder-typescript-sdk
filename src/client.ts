import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Cancelimagecreation } from "./resources/cancelimagecreation.js";
import { CreateImage } from "./resources/create-image.js";
import { Createcomponent } from "./resources/createcomponent.js";
import { Createcontainerrecipe } from "./resources/createcontainerrecipe.js";
import { Createdistributionconfiguration } from "./resources/createdistributionconfiguration.js";
import { Createimagepipeline } from "./resources/createimagepipeline.js";
import { Createimagerecipe } from "./resources/createimagerecipe.js";
import { Createinfrastructureconfiguration } from "./resources/createinfrastructureconfiguration.js";
import { Deletecomponent } from "./resources/deletecomponent.js";
import { Deletecontainerrecipe } from "./resources/deletecontainerrecipe.js";
import { Deletedistributionconfiguration } from "./resources/deletedistributionconfiguration.js";
import { Deleteimage } from "./resources/deleteimage.js";
import { Deleteimagepipeline } from "./resources/deleteimagepipeline.js";
import { Deleteimagerecipe } from "./resources/deleteimagerecipe.js";
import { Deleteinfrastructureconfiguration } from "./resources/deleteinfrastructureconfiguration.js";
import { GetComponent } from "./resources/get-component.js";
import { Getcomponentpolicy } from "./resources/getcomponentpolicy.js";
import { Getcontainerrecipe } from "./resources/getcontainerrecipe.js";
import { Getcontainerrecipepolicy } from "./resources/getcontainerrecipepolicy.js";
import { Getdistributionconfiguration } from "./resources/getdistributionconfiguration.js";
import { Getimage } from "./resources/getimage.js";
import { Getimagepipeline } from "./resources/getimagepipeline.js";
import { Getimagepolicy } from "./resources/getimagepolicy.js";
import { Getimagerecipe } from "./resources/getimagerecipe.js";
import { Getimagerecipepolicy } from "./resources/getimagerecipepolicy.js";
import { Getinfrastructureconfiguration } from "./resources/getinfrastructureconfiguration.js";
import { Getworkflowexecution } from "./resources/getworkflowexecution.js";
import { Getworkflowstepexecution } from "./resources/getworkflowstepexecution.js";
import { Importcomponent } from "./resources/importcomponent.js";
import { Importvmimage } from "./resources/importvmimage.js";
import { ListComponents } from "./resources/list-components.js";
import { ListImages } from "./resources/list-images.js";
import { Listcomponentbuildversions } from "./resources/listcomponentbuildversions.js";
import { Listcontainerrecipes } from "./resources/listcontainerrecipes.js";
import { Listdistributionconfigurations } from "./resources/listdistributionconfigurations.js";
import { Listimagebuildversions } from "./resources/listimagebuildversions.js";
import { Listimagepackages } from "./resources/listimagepackages.js";
import { Listimagepipelineimages } from "./resources/listimagepipelineimages.js";
import { Listimagepipelines } from "./resources/listimagepipelines.js";
import { Listimagerecipes } from "./resources/listimagerecipes.js";
import { Listimagescanfindingaggregations } from "./resources/listimagescanfindingaggregations.js";
import { Listimagescanfindings } from "./resources/listimagescanfindings.js";
import { Listinfrastructureconfigurations } from "./resources/listinfrastructureconfigurations.js";
import { Listworkflowexecutions } from "./resources/listworkflowexecutions.js";
import { Listworkflowstepexecutions } from "./resources/listworkflowstepexecutions.js";
import { Operations } from "./resources/operations.js";
import { Putcomponentpolicy } from "./resources/putcomponentpolicy.js";
import { Putcontainerrecipepolicy } from "./resources/putcontainerrecipepolicy.js";
import { Putimagepolicy } from "./resources/putimagepolicy.js";
import { Putimagerecipepolicy } from "./resources/putimagerecipepolicy.js";
import { Startimagepipelineexecution } from "./resources/startimagepipelineexecution.js";
import { Tags } from "./resources/tags.js";
import { Updatedistributionconfiguration } from "./resources/updatedistributionconfiguration.js";
import { Updateimagepipeline } from "./resources/updateimagepipeline.js";
import { Updateinfrastructureconfiguration } from "./resources/updateinfrastructureconfiguration.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for EC2 Image Builder. 1 operation(s).
 */
export class AmazonEc2ImageBuilderClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #cancelimagecreation?: Cancelimagecreation;
  #createImage?: CreateImage;
  #createcomponent?: Createcomponent;
  #createcontainerrecipe?: Createcontainerrecipe;
  #createdistributionconfiguration?: Createdistributionconfiguration;
  #createimagepipeline?: Createimagepipeline;
  #createimagerecipe?: Createimagerecipe;
  #createinfrastructureconfiguration?: Createinfrastructureconfiguration;
  #deletecomponent?: Deletecomponent;
  #deletecontainerrecipe?: Deletecontainerrecipe;
  #deletedistributionconfiguration?: Deletedistributionconfiguration;
  #deleteimage?: Deleteimage;
  #deleteimagepipeline?: Deleteimagepipeline;
  #deleteimagerecipe?: Deleteimagerecipe;
  #deleteinfrastructureconfiguration?: Deleteinfrastructureconfiguration;
  #getComponent?: GetComponent;
  #getcomponentpolicy?: Getcomponentpolicy;
  #getcontainerrecipe?: Getcontainerrecipe;
  #getcontainerrecipepolicy?: Getcontainerrecipepolicy;
  #getdistributionconfiguration?: Getdistributionconfiguration;
  #getimage?: Getimage;
  #getimagepipeline?: Getimagepipeline;
  #getimagepolicy?: Getimagepolicy;
  #getimagerecipe?: Getimagerecipe;
  #getimagerecipepolicy?: Getimagerecipepolicy;
  #getinfrastructureconfiguration?: Getinfrastructureconfiguration;
  #getworkflowexecution?: Getworkflowexecution;
  #getworkflowstepexecution?: Getworkflowstepexecution;
  #importcomponent?: Importcomponent;
  #importvmimage?: Importvmimage;
  #listComponents?: ListComponents;
  #listImages?: ListImages;
  #listcomponentbuildversions?: Listcomponentbuildversions;
  #listcontainerrecipes?: Listcontainerrecipes;
  #listdistributionconfigurations?: Listdistributionconfigurations;
  #listimagebuildversions?: Listimagebuildversions;
  #listimagepackages?: Listimagepackages;
  #listimagepipelineimages?: Listimagepipelineimages;
  #listimagepipelines?: Listimagepipelines;
  #listimagerecipes?: Listimagerecipes;
  #listimagescanfindingaggregations?: Listimagescanfindingaggregations;
  #listimagescanfindings?: Listimagescanfindings;
  #listinfrastructureconfigurations?: Listinfrastructureconfigurations;
  #listworkflowexecutions?: Listworkflowexecutions;
  #listworkflowstepexecutions?: Listworkflowstepexecutions;
  #operations?: Operations;
  #putcomponentpolicy?: Putcomponentpolicy;
  #putcontainerrecipepolicy?: Putcontainerrecipepolicy;
  #putimagepolicy?: Putimagepolicy;
  #putimagerecipepolicy?: Putimagerecipepolicy;
  #startimagepipelineexecution?: Startimagepipelineexecution;
  #tags?: Tags;
  #updatedistributionconfiguration?: Updatedistributionconfiguration;
  #updateimagepipeline?: Updateimagepipeline;
  #updateinfrastructureconfiguration?: Updateinfrastructureconfiguration;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_EC2_IMAGE_BUILDER_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonEc2ImageBuilderClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get cancelimagecreation(): Cancelimagecreation {
    return (this.#cancelimagecreation ??= new Cancelimagecreation(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get createImage(): CreateImage {
    return (this.#createImage ??= new CreateImage(this.#rawClient, this.#servers, this.#auth));
  }

  get createcomponent(): Createcomponent {
    return (this.#createcomponent ??= new Createcomponent(this.#rawClient, this.#servers, this.#auth));
  }

  get createcontainerrecipe(): Createcontainerrecipe {
    return (this.#createcontainerrecipe ??= new Createcontainerrecipe(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get createdistributionconfiguration(): Createdistributionconfiguration {
    return (this.#createdistributionconfiguration ??= new Createdistributionconfiguration(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get createimagepipeline(): Createimagepipeline {
    return (this.#createimagepipeline ??= new Createimagepipeline(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get createimagerecipe(): Createimagerecipe {
    return (this.#createimagerecipe ??= new Createimagerecipe(this.#rawClient, this.#servers, this.#auth));
  }

  get createinfrastructureconfiguration(): Createinfrastructureconfiguration {
    return (this.#createinfrastructureconfiguration ??= new Createinfrastructureconfiguration(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get deletecomponent(): Deletecomponent {
    return (this.#deletecomponent ??= new Deletecomponent(this.#rawClient, this.#servers, this.#auth));
  }

  get deletecontainerrecipe(): Deletecontainerrecipe {
    return (this.#deletecontainerrecipe ??= new Deletecontainerrecipe(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get deletedistributionconfiguration(): Deletedistributionconfiguration {
    return (this.#deletedistributionconfiguration ??= new Deletedistributionconfiguration(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get deleteimage(): Deleteimage {
    return (this.#deleteimage ??= new Deleteimage(this.#rawClient, this.#servers, this.#auth));
  }

  get deleteimagepipeline(): Deleteimagepipeline {
    return (this.#deleteimagepipeline ??= new Deleteimagepipeline(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get deleteimagerecipe(): Deleteimagerecipe {
    return (this.#deleteimagerecipe ??= new Deleteimagerecipe(this.#rawClient, this.#servers, this.#auth));
  }

  get deleteinfrastructureconfiguration(): Deleteinfrastructureconfiguration {
    return (this.#deleteinfrastructureconfiguration ??= new Deleteinfrastructureconfiguration(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get getComponent(): GetComponent {
    return (this.#getComponent ??= new GetComponent(this.#rawClient, this.#servers, this.#auth));
  }

  get getcomponentpolicy(): Getcomponentpolicy {
    return (this.#getcomponentpolicy ??= new Getcomponentpolicy(this.#rawClient, this.#servers, this.#auth));
  }

  get getcontainerrecipe(): Getcontainerrecipe {
    return (this.#getcontainerrecipe ??= new Getcontainerrecipe(this.#rawClient, this.#servers, this.#auth));
  }

  get getcontainerrecipepolicy(): Getcontainerrecipepolicy {
    return (this.#getcontainerrecipepolicy ??= new Getcontainerrecipepolicy(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get getdistributionconfiguration(): Getdistributionconfiguration {
    return (this.#getdistributionconfiguration ??= new Getdistributionconfiguration(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get getimage(): Getimage {
    return (this.#getimage ??= new Getimage(this.#rawClient, this.#servers, this.#auth));
  }

  get getimagepipeline(): Getimagepipeline {
    return (this.#getimagepipeline ??= new Getimagepipeline(this.#rawClient, this.#servers, this.#auth));
  }

  get getimagepolicy(): Getimagepolicy {
    return (this.#getimagepolicy ??= new Getimagepolicy(this.#rawClient, this.#servers, this.#auth));
  }

  get getimagerecipe(): Getimagerecipe {
    return (this.#getimagerecipe ??= new Getimagerecipe(this.#rawClient, this.#servers, this.#auth));
  }

  get getimagerecipepolicy(): Getimagerecipepolicy {
    return (this.#getimagerecipepolicy ??= new Getimagerecipepolicy(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get getinfrastructureconfiguration(): Getinfrastructureconfiguration {
    return (this.#getinfrastructureconfiguration ??= new Getinfrastructureconfiguration(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get getworkflowexecution(): Getworkflowexecution {
    return (this.#getworkflowexecution ??= new Getworkflowexecution(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get getworkflowstepexecution(): Getworkflowstepexecution {
    return (this.#getworkflowstepexecution ??= new Getworkflowstepexecution(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get importcomponent(): Importcomponent {
    return (this.#importcomponent ??= new Importcomponent(this.#rawClient, this.#servers, this.#auth));
  }

  get importvmimage(): Importvmimage {
    return (this.#importvmimage ??= new Importvmimage(this.#rawClient, this.#servers, this.#auth));
  }

  get listComponents(): ListComponents {
    return (this.#listComponents ??= new ListComponents(this.#rawClient, this.#servers, this.#auth));
  }

  get listImages(): ListImages {
    return (this.#listImages ??= new ListImages(this.#rawClient, this.#servers, this.#auth));
  }

  get listcomponentbuildversions(): Listcomponentbuildversions {
    return (this.#listcomponentbuildversions ??= new Listcomponentbuildversions(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get listcontainerrecipes(): Listcontainerrecipes {
    return (this.#listcontainerrecipes ??= new Listcontainerrecipes(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get listdistributionconfigurations(): Listdistributionconfigurations {
    return (this.#listdistributionconfigurations ??= new Listdistributionconfigurations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get listimagebuildversions(): Listimagebuildversions {
    return (this.#listimagebuildversions ??= new Listimagebuildversions(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get listimagepackages(): Listimagepackages {
    return (this.#listimagepackages ??= new Listimagepackages(this.#rawClient, this.#servers, this.#auth));
  }

  get listimagepipelineimages(): Listimagepipelineimages {
    return (this.#listimagepipelineimages ??= new Listimagepipelineimages(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get listimagepipelines(): Listimagepipelines {
    return (this.#listimagepipelines ??= new Listimagepipelines(this.#rawClient, this.#servers, this.#auth));
  }

  get listimagerecipes(): Listimagerecipes {
    return (this.#listimagerecipes ??= new Listimagerecipes(this.#rawClient, this.#servers, this.#auth));
  }

  get listimagescanfindingaggregations(): Listimagescanfindingaggregations {
    return (this.#listimagescanfindingaggregations ??= new Listimagescanfindingaggregations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get listimagescanfindings(): Listimagescanfindings {
    return (this.#listimagescanfindings ??= new Listimagescanfindings(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get listinfrastructureconfigurations(): Listinfrastructureconfigurations {
    return (this.#listinfrastructureconfigurations ??= new Listinfrastructureconfigurations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get listworkflowexecutions(): Listworkflowexecutions {
    return (this.#listworkflowexecutions ??= new Listworkflowexecutions(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get listworkflowstepexecutions(): Listworkflowstepexecutions {
    return (this.#listworkflowstepexecutions ??= new Listworkflowstepexecutions(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get putcomponentpolicy(): Putcomponentpolicy {
    return (this.#putcomponentpolicy ??= new Putcomponentpolicy(this.#rawClient, this.#servers, this.#auth));
  }

  get putcontainerrecipepolicy(): Putcontainerrecipepolicy {
    return (this.#putcontainerrecipepolicy ??= new Putcontainerrecipepolicy(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get putimagepolicy(): Putimagepolicy {
    return (this.#putimagepolicy ??= new Putimagepolicy(this.#rawClient, this.#servers, this.#auth));
  }

  get putimagerecipepolicy(): Putimagerecipepolicy {
    return (this.#putimagerecipepolicy ??= new Putimagerecipepolicy(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get startimagepipelineexecution(): Startimagepipelineexecution {
    return (this.#startimagepipelineexecution ??= new Startimagepipelineexecution(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get updatedistributionconfiguration(): Updatedistributionconfiguration {
    return (this.#updatedistributionconfiguration ??= new Updatedistributionconfiguration(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get updateimagepipeline(): Updateimagepipeline {
    return (this.#updateimagepipeline ??= new Updateimagepipeline(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get updateinfrastructureconfiguration(): Updateinfrastructureconfiguration {
    return (this.#updateinfrastructureconfiguration ??= new Updateinfrastructureconfiguration(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }
}
