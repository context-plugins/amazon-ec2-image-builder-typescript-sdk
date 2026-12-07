# Reference

> Source: [AmazonEc2ImageBuilderClient](src/client.ts)

## Cancelimagecreation

> Source: [Cancelimagecreation](src/resources/cancelimagecreation.ts)

<details>
<summary><code>cancelImageCreation(request?: Cancelimagecreation.CancelImageCreationRequestParams, options?: RequestOptions): ApiPromise&lt;CancelImageCreationResponse, Cancelimagecreation.CancelImageCreationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels the creation of an image. This operation can only be used on images in a non-terminal state. Cancellation is asynchronous: the request returns immediately, then Image Builder stops the running build and moves the image to the CANCELLED state. Output resources that the build already created, such as AMIs and snapshots, aren't removed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cancelimagecreation.cancelImageCreation({
    body: {
      imageBuildVersionArn: "arn:aws:imagebuilder:us-west-2:111122223333:image/my-example-recipe/1.0.0/1",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE77777",
    },
  });
  // TODO: Handle 'response' of type CancelImageCreationResponse
} catch (err) {
  // TODO: Handle 'err' of type Cancelimagecreation.CancelImageCreationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cancelimagecreation
  .cancelImageCreation({
    body: {
      imageBuildVersionArn: "arn:aws:imagebuilder:us-west-2:111122223333:image/my-example-recipe/1.0.0/1",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE77777",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelImageCreationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CancelImageCreationRequest](src/models/cancel-image-creation-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cancelimagecreation.cancelImageCreation(request)`

- **OnSuccess**: <code>[CancelImageCreationResponse](src/models/cancel-image-creation-response.ts)</code>
- **OnError**: throws <code>[Cancelimagecreation.CancelImageCreationError](src/resources/cancelimagecreation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cancelimagecreation.cancelImageCreation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelImageCreationResponse, Cancelimagecreation.CancelImageCreationError&gt;</code>, with `result.value` of type <code>[CancelImageCreationResponse](src/models/cancel-image-creation-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CreateImage

> Source: [CreateImage](src/resources/create-image.ts)

<details>
<summary><code>createImage(request?: CreateImage.CreateImageRequestParams, options?: RequestOptions): ApiPromise&lt;CreateImageResponse, CreateImage.CreateImageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new image along with all configured output resources defined in the distribution configuration. You must specify exactly one recipe for your image, using either a containerRecipeArn or an imageRecipeArn. The response returns as soon as Image Builder creates the new image resource. The image build process runs asynchronously. To check its progress, call GetImage and check the image status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.createImage.createImage({
    body: {
      imageRecipeArn: "arn:aws:imagebuilder:us-west-2:111122223333:image-recipe/my-example-recipe/1.0.0",
      infrastructureConfigurationArn:
        "arn:aws:imagebuilder:us-west-2:111122223333:infrastructure-configuration/my-example-infrastructure",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLEeeeee",
    },
  });
  // TODO: Handle 'response' of type CreateImageResponse
} catch (err) {
  // TODO: Handle 'err' of type CreateImage.CreateImageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.createImage
  .createImage({
    body: {
      imageRecipeArn: "arn:aws:imagebuilder:us-west-2:111122223333:image-recipe/my-example-recipe/1.0.0",
      infrastructureConfigurationArn:
        "arn:aws:imagebuilder:us-west-2:111122223333:infrastructure-configuration/my-example-infrastructure",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLEeeeee",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateImageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateImageRequest](src/models/create-image-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.createImage.createImage(request)`

- **OnSuccess**: <code>[CreateImageResponse](src/models/create-image-response.ts)</code>
- **OnError**: throws <code>[CreateImage.CreateImageError](src/resources/create-image.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.createImage.createImage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateImageResponse, CreateImage.CreateImageError&gt;</code>, with `result.value` of type <code>[CreateImageResponse](src/models/create-image-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Createcomponent

> Source: [Createcomponent](src/resources/createcomponent.ts)

<details>
<summary><code>createComponent(request?: Createcomponent.CreateComponentRequestParams, options?: RequestOptions): ApiPromise&lt;CreateComponentResponse, Createcomponent.CreateComponentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new component that can be used to build, validate, test, and assess your image. The component is based on a YAML document that you specify using exactly one of the following methods: Inline, using the data property in the request body. A URL that points to a YAML document file stored in Amazon S3, using the uri property in the request body. Image Builder determines the component type from the document. If the document contains a single phase named test, the component type is TEST. Otherwise, the component type is BUILD.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.createcomponent.createComponent({
    body: {
      name: "my-example-parameterized-component",
      semanticVersion: "1.0.0",
      description: "Installs a configurable version of my application",
      platform: Platform.Linux,
      uri: "s3://amzn-s3-demo-bucket/components/install-my-app.yaml",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE10101",
    },
  });
  // TODO: Handle 'response' of type CreateComponentResponse
} catch (err) {
  // TODO: Handle 'err' of type Createcomponent.CreateComponentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.createcomponent
  .createComponent({
    body: {
      name: "my-example-parameterized-component",
      semanticVersion: "1.0.0",
      description: "Installs a configurable version of my application",
      platform: Platform.Linux,
      uri: "s3://amzn-s3-demo-bucket/components/install-my-app.yaml",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE10101",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateComponentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateComponentRequest](src/models/create-component-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.createcomponent.createComponent(request)`

- **OnSuccess**: <code>[CreateComponentResponse](src/models/create-component-response.ts)</code>
- **OnError**: throws <code>[Createcomponent.CreateComponentError](src/resources/createcomponent.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.createcomponent.createComponent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateComponentResponse, Createcomponent.CreateComponentError&gt;</code>, with `result.value` of type <code>[CreateComponentResponse](src/models/create-component-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Createcontainerrecipe

> Source: [Createcontainerrecipe](src/resources/createcontainerrecipe.ts)

<details>
<summary><code>createContainerRecipe(request?: Createcontainerrecipe.CreateContainerRecipeRequestParams, options?: RequestOptions): ApiPromise&lt;CreateContainerRecipeResponse, Createcontainerrecipe.CreateContainerRecipeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new container recipe. Container recipes define how images are configured, tested, and assessed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.createcontainerrecipe.createContainerRecipe({
    body: {
      name: "my-example-container-recipe",
      description:
        "A container recipe that builds on an ECS-optimized instance image with a larger build volume",
      semanticVersion: "1.1.0",
      components: [
        {
          componentArn:
            "arn:aws:imagebuilder:us-west-2:111122223333:component/my-example-container-component/1.0.0/1",
        },
      ],
      instanceConfiguration: {
        image: "ami-1234567890abcdef0",
        blockDeviceMappings: [
          {
            deviceName: "/dev/xvda",
            ebs: { deleteOnTermination: true, volumeSize: 40, volumeType: VolumeType.Gp3 },
          },
        ],
      },
      dockerfileTemplateData:
        "FROM {{{ imagebuilder:parentImage }}}\n{{{ imagebuilder:environments }}}\n{{{ imagebuilder:components }}}\n",
      parentImage: "amazonlinux:latest",
      targetRepository: { repositoryName: "my-example-container-repo" },
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE40404",
    },
  });
  // TODO: Handle 'response' of type CreateContainerRecipeResponse
} catch (err) {
  // TODO: Handle 'err' of type Createcontainerrecipe.CreateContainerRecipeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.createcontainerrecipe
  .createContainerRecipe({
    body: {
      name: "my-example-container-recipe",
      description:
        "A container recipe that builds on an ECS-optimized instance image with a larger build volume",
      semanticVersion: "1.1.0",
      components: [
        {
          componentArn:
            "arn:aws:imagebuilder:us-west-2:111122223333:component/my-example-container-component/1.0.0/1",
        },
      ],
      instanceConfiguration: {
        image: "ami-1234567890abcdef0",
        blockDeviceMappings: [
          {
            deviceName: "/dev/xvda",
            ebs: { deleteOnTermination: true, volumeSize: 40, volumeType: VolumeType.Gp3 },
          },
        ],
      },
      dockerfileTemplateData:
        "FROM {{{ imagebuilder:parentImage }}}\n{{{ imagebuilder:environments }}}\n{{{ imagebuilder:components }}}\n",
      parentImage: "amazonlinux:latest",
      targetRepository: { repositoryName: "my-example-container-repo" },
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE40404",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateContainerRecipeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateContainerRecipeRequest](src/models/create-container-recipe-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.createcontainerrecipe.createContainerRecipe(request)`

- **OnSuccess**: <code>[CreateContainerRecipeResponse](src/models/create-container-recipe-response.ts)</code>
- **OnError**: throws <code>[Createcontainerrecipe.CreateContainerRecipeError](src/resources/createcontainerrecipe.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.createcontainerrecipe.createContainerRecipe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateContainerRecipeResponse, Createcontainerrecipe.CreateContainerRecipeError&gt;</code>, with `result.value` of type <code>[CreateContainerRecipeResponse](src/models/create-container-recipe-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Createdistributionconfiguration

> Source: [Createdistributionconfiguration](src/resources/createdistributionconfiguration.ts)

<details>
<summary><code>createDistributionConfiguration(request?: Createdistributionconfiguration.CreateDistributionConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;CreateDistributionConfigurationResponse, Createdistributionconfiguration.CreateDistributionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new distribution configuration. Distribution configurations define and configure the outputs for your images, including the target Regions, accounts, and settings for each Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.createdistributionconfiguration.createDistributionConfiguration({
    body: {
      name: "my-example-distribution",
      description: "Copies the output AMI to a second Region",
      distributions: [
        {
          region: "us-west-2",
          amiDistributionConfiguration: { name: "my-example-image-{{ imagebuilder:buildDate }}" },
        },
        {
          region: "us-east-1",
          amiDistributionConfiguration: { name: "my-example-image-{{ imagebuilder:buildDate }}" },
        },
      ],
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE44444",
    },
  });
  // TODO: Handle 'response' of type CreateDistributionConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Createdistributionconfiguration.CreateDistributionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.createdistributionconfiguration
  .createDistributionConfiguration({
    body: {
      name: "my-example-distribution",
      description: "Copies the output AMI to a second Region",
      distributions: [
        {
          region: "us-west-2",
          amiDistributionConfiguration: { name: "my-example-image-{{ imagebuilder:buildDate }}" },
        },
        {
          region: "us-east-1",
          amiDistributionConfiguration: { name: "my-example-image-{{ imagebuilder:buildDate }}" },
        },
      ],
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE44444",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDistributionConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateDistributionConfigurationRequest](src/models/create-distribution-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.createdistributionconfiguration.createDistributionConfiguration(request)`

- **OnSuccess**: <code>[CreateDistributionConfigurationResponse](src/models/create-distribution-configuration-response.ts)</code>
- **OnError**: throws <code>[Createdistributionconfiguration.CreateDistributionConfigurationError](src/resources/createdistributionconfiguration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.createdistributionconfiguration.createDistributionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDistributionConfigurationResponse, Createdistributionconfiguration.CreateDistributionConfigurationError&gt;</code>, with `result.value` of type <code>[CreateDistributionConfigurationResponse](src/models/create-distribution-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Createimagepipeline

> Source: [Createimagepipeline](src/resources/createimagepipeline.ts)

<details>
<summary><code>createImagePipeline(request?: Createimagepipeline.CreateImagePipelineRequestParams, options?: RequestOptions): ApiPromise&lt;CreateImagePipelineResponse, Createimagepipeline.CreateImagePipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new image pipeline. Use image pipelines to automate the creation and distribution of images. You must specify exactly one recipe for the pipeline, using either a containerRecipeArn or an imageRecipeArn.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.createimagepipeline.createImagePipeline({
    body: {
      name: "my-example-pipeline",
      description: "Builds a new version of my image every Sunday",
      imageRecipeArn: "arn:aws:imagebuilder:us-west-2:111122223333:image-recipe/my-example-recipe/1.0.0",
      infrastructureConfigurationArn:
        "arn:aws:imagebuilder:us-west-2:111122223333:infrastructure-configuration/my-example-infrastructure",
      distributionConfigurationArn:
        "arn:aws:imagebuilder:us-west-2:111122223333:distribution-configuration/my-example-distribution",
      schedule: {
        scheduleExpression: "cron(0 9 ? * SUN *)",
        pipelineExecutionStartCondition:
          PipelineExecutionStartCondition.ExpressionMatchAndDependencyUpdatesAvailable,
      },
      status: Status.Enabled,
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE55555",
    },
  });
  // TODO: Handle 'response' of type CreateImagePipelineResponse
} catch (err) {
  // TODO: Handle 'err' of type Createimagepipeline.CreateImagePipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.createimagepipeline
  .createImagePipeline({
    body: {
      name: "my-example-pipeline",
      description: "Builds a new version of my image every Sunday",
      imageRecipeArn: "arn:aws:imagebuilder:us-west-2:111122223333:image-recipe/my-example-recipe/1.0.0",
      infrastructureConfigurationArn:
        "arn:aws:imagebuilder:us-west-2:111122223333:infrastructure-configuration/my-example-infrastructure",
      distributionConfigurationArn:
        "arn:aws:imagebuilder:us-west-2:111122223333:distribution-configuration/my-example-distribution",
      schedule: {
        scheduleExpression: "cron(0 9 ? * SUN *)",
        pipelineExecutionStartCondition:
          PipelineExecutionStartCondition.ExpressionMatchAndDependencyUpdatesAvailable,
      },
      status: Status.Enabled,
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE55555",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateImagePipelineResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateImagePipelineRequest](src/models/create-image-pipeline-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.createimagepipeline.createImagePipeline(request)`

- **OnSuccess**: <code>[CreateImagePipelineResponse](src/models/create-image-pipeline-response.ts)</code>
- **OnError**: throws <code>[Createimagepipeline.CreateImagePipelineError](src/resources/createimagepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.createimagepipeline.createImagePipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateImagePipelineResponse, Createimagepipeline.CreateImagePipelineError&gt;</code>, with `result.value` of type <code>[CreateImagePipelineResponse](src/models/create-image-pipeline-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Createimagerecipe

> Source: [Createimagerecipe](src/resources/createimagerecipe.ts)

<details>
<summary><code>createImageRecipe(request?: Createimagerecipe.CreateImageRecipeRequestParams, options?: RequestOptions): ApiPromise&lt;CreateImageRecipeResponse, Createimagerecipe.CreateImageRecipeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new image recipe. Image recipes define how images are configured, tested, and assessed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.createimagerecipe.createImageRecipe({
    body: {
      name: "my-example-recipe",
      description: "An image recipe that installs my application on Amazon Linux 2023",
      semanticVersion: "1.0.0",
      components: [
        {
          componentArn: "arn:aws:imagebuilder:us-west-2:111122223333:component/my-example-component/1.0.0/1",
        },
      ],
      parentImage: "arn:aws:imagebuilder:us-west-2:aws:image/amazon-linux-2023-x86/x.x.x",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE22222",
    },
  });
  // TODO: Handle 'response' of type CreateImageRecipeResponse
} catch (err) {
  // TODO: Handle 'err' of type Createimagerecipe.CreateImageRecipeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.createimagerecipe
  .createImageRecipe({
    body: {
      name: "my-example-recipe",
      description: "An image recipe that installs my application on Amazon Linux 2023",
      semanticVersion: "1.0.0",
      components: [
        {
          componentArn: "arn:aws:imagebuilder:us-west-2:111122223333:component/my-example-component/1.0.0/1",
        },
      ],
      parentImage: "arn:aws:imagebuilder:us-west-2:aws:image/amazon-linux-2023-x86/x.x.x",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE22222",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateImageRecipeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateImageRecipeRequest](src/models/create-image-recipe-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.createimagerecipe.createImageRecipe(request)`

- **OnSuccess**: <code>[CreateImageRecipeResponse](src/models/create-image-recipe-response.ts)</code>
- **OnError**: throws <code>[Createimagerecipe.CreateImageRecipeError](src/resources/createimagerecipe.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.createimagerecipe.createImageRecipe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateImageRecipeResponse, Createimagerecipe.CreateImageRecipeError&gt;</code>, with `result.value` of type <code>[CreateImageRecipeResponse](src/models/create-image-recipe-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Createinfrastructureconfiguration

> Source: [Createinfrastructureconfiguration](src/resources/createinfrastructureconfiguration.ts)

<details>
<summary><code>createInfrastructureConfiguration(request?: Createinfrastructureconfiguration.CreateInfrastructureConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;CreateInfrastructureConfigurationResponse, Createinfrastructureconfiguration.CreateInfrastructureConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new infrastructure configuration. An infrastructure configuration defines the environment in which your image will be built and tested.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.createinfrastructureconfiguration.createInfrastructureConfiguration({
    body: {
      name: "my-example-infrastructure",
      description: "An infrastructure configuration for Amazon Linux builds",
      instanceTypes: ["t3.medium", "t3.large"],
      instanceProfileName: "EC2InstanceProfileForImageBuilder",
      terminateInstanceOnFailure: true,
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE33333",
    },
  });
  // TODO: Handle 'response' of type CreateInfrastructureConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Createinfrastructureconfiguration.CreateInfrastructureConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.createinfrastructureconfiguration
  .createInfrastructureConfiguration({
    body: {
      name: "my-example-infrastructure",
      description: "An infrastructure configuration for Amazon Linux builds",
      instanceTypes: ["t3.medium", "t3.large"],
      instanceProfileName: "EC2InstanceProfileForImageBuilder",
      terminateInstanceOnFailure: true,
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE33333",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateInfrastructureConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateInfrastructureConfigurationRequest](src/models/create-infrastructure-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.createinfrastructureconfiguration.createInfrastructureConfiguration(request)`

- **OnSuccess**: <code>[CreateInfrastructureConfigurationResponse](src/models/create-infrastructure-configuration-response.ts)</code>
- **OnError**: throws <code>[Createinfrastructureconfiguration.CreateInfrastructureConfigurationError](src/resources/createinfrastructureconfiguration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.createinfrastructureconfiguration.createInfrastructureConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateInfrastructureConfigurationResponse, Createinfrastructureconfiguration.CreateInfrastructureConfigurationError&gt;</code>, with `result.value` of type <code>[CreateInfrastructureConfigurationResponse](src/models/create-infrastructure-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Deletecomponent

> Source: [Deletecomponent](src/resources/deletecomponent.ts)

<details>
<summary><code>deleteComponent(request: Deletecomponent.DeleteComponentRequest, options?: RequestOptions): ApiPromise&lt;DeleteComponentResponse, Deletecomponent.DeleteComponentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a component build version. The request fails with ResourceDependencyException if an image recipe or container recipe references this component version. It also fails if the component build version is shared with other accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deletecomponent.deleteComponent({
    componentBuildVersionArn: "some example string",
  });
  // TODO: Handle 'response' of type DeleteComponentResponse
} catch (err) {
  // TODO: Handle 'err' of type Deletecomponent.DeleteComponentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deletecomponent
  .deleteComponent({ componentBuildVersionArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteComponentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>componentBuildVersionArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the component build version to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deletecomponent.deleteComponent(request)`

- **OnSuccess**: <code>[DeleteComponentResponse](src/models/delete-component-response.ts)</code>
- **OnError**: throws <code>[Deletecomponent.DeleteComponentError](src/resources/deletecomponent.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deletecomponent.deleteComponent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteComponentResponse, Deletecomponent.DeleteComponentError&gt;</code>, with `result.value` of type <code>[DeleteComponentResponse](src/models/delete-component-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Deletecontainerrecipe

> Source: [Deletecontainerrecipe](src/resources/deletecontainerrecipe.ts)

<details>
<summary><code>deleteContainerRecipe(request: Deletecontainerrecipe.DeleteContainerRecipeRequest, options?: RequestOptions): ApiPromise&lt;DeleteContainerRecipeResponse, Deletecontainerrecipe.DeleteContainerRecipeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a container recipe. The request fails with ResourceDependencyException if the recipe is shared with other accounts, or if an image pipeline references it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deletecontainerrecipe.deleteContainerRecipe({
    containerRecipeArn: "some example string",
  });
  // TODO: Handle 'response' of type DeleteContainerRecipeResponse
} catch (err) {
  // TODO: Handle 'err' of type Deletecontainerrecipe.DeleteContainerRecipeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deletecontainerrecipe
  .deleteContainerRecipe({ containerRecipeArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteContainerRecipeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>containerRecipeArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the container recipe to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deletecontainerrecipe.deleteContainerRecipe(request)`

- **OnSuccess**: <code>[DeleteContainerRecipeResponse](src/models/delete-container-recipe-response.ts)</code>
- **OnError**: throws <code>[Deletecontainerrecipe.DeleteContainerRecipeError](src/resources/deletecontainerrecipe.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deletecontainerrecipe.deleteContainerRecipe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteContainerRecipeResponse, Deletecontainerrecipe.DeleteContainerRecipeError&gt;</code>, with `result.value` of type <code>[DeleteContainerRecipeResponse](src/models/delete-container-recipe-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Deletedistributionconfiguration

> Source: [Deletedistributionconfiguration](src/resources/deletedistributionconfiguration.ts)

<details>
<summary><code>deleteDistributionConfiguration(request: Deletedistributionconfiguration.DeleteDistributionConfigurationRequest, options?: RequestOptions): ApiPromise&lt;DeleteDistributionConfigurationResponse, Deletedistributionconfiguration.DeleteDistributionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a distribution configuration. You can't delete a configuration that an image pipeline still references. The request fails with ResourceDependencyException. Update or delete the referencing pipelines first.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deletedistributionconfiguration.deleteDistributionConfiguration({
    distributionConfigurationArn: "some example string",
  });
  // TODO: Handle 'response' of type DeleteDistributionConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Deletedistributionconfiguration.DeleteDistributionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deletedistributionconfiguration
  .deleteDistributionConfiguration({ distributionConfigurationArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteDistributionConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>distributionConfigurationArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the distribution configuration to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deletedistributionconfiguration.deleteDistributionConfiguration(request)`

- **OnSuccess**: <code>[DeleteDistributionConfigurationResponse](src/models/delete-distribution-configuration-response.ts)</code>
- **OnError**: throws <code>[Deletedistributionconfiguration.DeleteDistributionConfigurationError](src/resources/deletedistributionconfiguration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deletedistributionconfiguration.deleteDistributionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteDistributionConfigurationResponse, Deletedistributionconfiguration.DeleteDistributionConfigurationError&gt;</code>, with `result.value` of type <code>[DeleteDistributionConfigurationResponse](src/models/delete-distribution-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Deleteimage

> Source: [Deleteimage](src/resources/deleteimage.ts)

<details>
<summary><code>deleteImage(request: Deleteimage.DeleteImageRequest, options?: RequestOptions): ApiPromise&lt;DeleteImageResponse, Deleteimage.DeleteImageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an Image Builder image resource. This does not delete any EC2 AMIs or ECR container images that are created during the image build process. You must clean those up separately, using the appropriate Amazon EC2 or Amazon ECR console actions, or API or CLI commands. The request fails with ResourceDependencyException if the image is shared with other accounts, or if other resources depend on it. It also fails while the image build is still running. Cancel an in-progress build with CancelImageCreation before you delete the image. To deregister an EC2 Linux AMI, see Deregister your Linux AMI in the Amazon EC2 User Guide . To deregister an EC2 Windows AMI, see Deregister your Windows AMI in the Amazon EC2 Windows Guide . To delete a container image from Amazon ECR, see Deleting an image in the Amazon ECR User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deleteimage.deleteImage({ imageBuildVersionArn: "some example string" });
  // TODO: Handle 'response' of type DeleteImageResponse
} catch (err) {
  // TODO: Handle 'err' of type Deleteimage.DeleteImageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deleteimage
  .deleteImage({ imageBuildVersionArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteImageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>imageBuildVersionArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the Image Builder image resource to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deleteimage.deleteImage(request)`

- **OnSuccess**: <code>[DeleteImageResponse](src/models/delete-image-response.ts)</code>
- **OnError**: throws <code>[Deleteimage.DeleteImageError](src/resources/deleteimage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deleteimage.deleteImage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteImageResponse, Deleteimage.DeleteImageError&gt;</code>, with `result.value` of type <code>[DeleteImageResponse](src/models/delete-image-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Deleteimagepipeline

> Source: [Deleteimagepipeline](src/resources/deleteimagepipeline.ts)

<details>
<summary><code>deleteImagePipeline(request: Deleteimagepipeline.DeleteImagePipelineRequest, options?: RequestOptions): ApiPromise&lt;DeleteImagePipelineResponse, Deleteimagepipeline.DeleteImagePipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an image pipeline. Images that the pipeline created aren't deleted - remove those separately with DeleteImage. You can delete a pipeline while a build that it started is still running. The build continues independently.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deleteimagepipeline.deleteImagePipeline({
    imagePipelineArn: "some example string",
  });
  // TODO: Handle 'response' of type DeleteImagePipelineResponse
} catch (err) {
  // TODO: Handle 'err' of type Deleteimagepipeline.DeleteImagePipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deleteimagepipeline
  .deleteImagePipeline({ imagePipelineArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteImagePipelineResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>imagePipelineArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the image pipeline to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deleteimagepipeline.deleteImagePipeline(request)`

- **OnSuccess**: <code>[DeleteImagePipelineResponse](src/models/delete-image-pipeline-response.ts)</code>
- **OnError**: throws <code>[Deleteimagepipeline.DeleteImagePipelineError](src/resources/deleteimagepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deleteimagepipeline.deleteImagePipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteImagePipelineResponse, Deleteimagepipeline.DeleteImagePipelineError&gt;</code>, with `result.value` of type <code>[DeleteImagePipelineResponse](src/models/delete-image-pipeline-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Deleteimagerecipe

> Source: [Deleteimagerecipe](src/resources/deleteimagerecipe.ts)

<details>
<summary><code>deleteImageRecipe(request: Deleteimagerecipe.DeleteImageRecipeRequest, options?: RequestOptions): ApiPromise&lt;DeleteImageRecipeResponse, Deleteimagerecipe.DeleteImageRecipeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an image recipe.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deleteimagerecipe.deleteImageRecipe({
    imageRecipeArn: "some example string",
  });
  // TODO: Handle 'response' of type DeleteImageRecipeResponse
} catch (err) {
  // TODO: Handle 'err' of type Deleteimagerecipe.DeleteImageRecipeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deleteimagerecipe
  .deleteImageRecipe({ imageRecipeArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteImageRecipeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>imageRecipeArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the image recipe to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deleteimagerecipe.deleteImageRecipe(request)`

- **OnSuccess**: <code>[DeleteImageRecipeResponse](src/models/delete-image-recipe-response.ts)</code>
- **OnError**: throws <code>[Deleteimagerecipe.DeleteImageRecipeError](src/resources/deleteimagerecipe.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deleteimagerecipe.deleteImageRecipe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteImageRecipeResponse, Deleteimagerecipe.DeleteImageRecipeError&gt;</code>, with `result.value` of type <code>[DeleteImageRecipeResponse](src/models/delete-image-recipe-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Deleteinfrastructureconfiguration

> Source: [Deleteinfrastructureconfiguration](src/resources/deleteinfrastructureconfiguration.ts)

<details>
<summary><code>deleteInfrastructureConfiguration(request: Deleteinfrastructureconfiguration.DeleteInfrastructureConfigurationRequest, options?: RequestOptions): ApiPromise&lt;DeleteInfrastructureConfigurationResponse, Deleteinfrastructureconfiguration.DeleteInfrastructureConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an infrastructure configuration. You can't delete a configuration that an image pipeline still references. The request fails with ResourceDependencyException. Update or delete the referencing pipelines first.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deleteinfrastructureconfiguration.deleteInfrastructureConfiguration({
    infrastructureConfigurationArn: "some example string",
  });
  // TODO: Handle 'response' of type DeleteInfrastructureConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Deleteinfrastructureconfiguration.DeleteInfrastructureConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deleteinfrastructureconfiguration
  .deleteInfrastructureConfiguration({ infrastructureConfigurationArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteInfrastructureConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>infrastructureConfigurationArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the infrastructure configuration to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deleteinfrastructureconfiguration.deleteInfrastructureConfiguration(request)`

- **OnSuccess**: <code>[DeleteInfrastructureConfigurationResponse](src/models/delete-infrastructure-configuration-response.ts)</code>
- **OnError**: throws <code>[Deleteinfrastructureconfiguration.DeleteInfrastructureConfigurationError](src/resources/deleteinfrastructureconfiguration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deleteinfrastructureconfiguration.deleteInfrastructureConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteInfrastructureConfigurationResponse, Deleteinfrastructureconfiguration.DeleteInfrastructureConfigurationError&gt;</code>, with `result.value` of type <code>[DeleteInfrastructureConfigurationResponse](src/models/delete-infrastructure-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## GetComponent

> Source: [GetComponent](src/resources/get-component.ts)

<details>
<summary><code>getComponent(request: GetComponent.GetComponentRequest, options?: RequestOptions): ApiPromise&lt;GetComponentResponse, GetComponent.GetComponentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a component object.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getComponent.getComponent({
    componentBuildVersionArn: "some example string",
  });
  // TODO: Handle 'response' of type GetComponentResponse
} catch (err) {
  // TODO: Handle 'err' of type GetComponent.GetComponentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getComponent
  .getComponent({ componentBuildVersionArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetComponentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>componentBuildVersionArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the component that you want to get. You can specify a build version ARN, or a component version ARN. The version can use the x wildcard in trailing positions, for example 1.0.x or 1.x.x. Version ARNs resolve to the latest available matching component build version. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getComponent.getComponent(request)`

- **OnSuccess**: <code>[GetComponentResponse](src/models/get-component-response.ts)</code>
- **OnError**: throws <code>[GetComponent.GetComponentError](src/resources/get-component.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getComponent.getComponent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetComponentResponse, GetComponent.GetComponentError&gt;</code>, with `result.value` of type <code>[GetComponentResponse](src/models/get-component-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Getcomponentpolicy

> Source: [Getcomponentpolicy](src/resources/getcomponentpolicy.ts)

<details>
<summary><code>getComponentPolicy(request: Getcomponentpolicy.GetComponentPolicyRequest, options?: RequestOptions): ApiPromise&lt;GetComponentPolicyResponse, Getcomponentpolicy.GetComponentPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a component policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getcomponentpolicy.getComponentPolicy({
    componentArn: "some example string",
  });
  // TODO: Handle 'response' of type GetComponentPolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Getcomponentpolicy.GetComponentPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getcomponentpolicy
  .getComponentPolicy({ componentArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetComponentPolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>componentArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the component whose policy you want to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getcomponentpolicy.getComponentPolicy(request)`

- **OnSuccess**: <code>[GetComponentPolicyResponse](src/models/get-component-policy-response.ts)</code>
- **OnError**: throws <code>[Getcomponentpolicy.GetComponentPolicyError](src/resources/getcomponentpolicy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getcomponentpolicy.getComponentPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetComponentPolicyResponse, Getcomponentpolicy.GetComponentPolicyError&gt;</code>, with `result.value` of type <code>[GetComponentPolicyResponse](src/models/get-component-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Getcontainerrecipe

> Source: [Getcontainerrecipe](src/resources/getcontainerrecipe.ts)

<details>
<summary><code>getContainerRecipe(request: Getcontainerrecipe.GetContainerRecipeRequest, options?: RequestOptions): ApiPromise&lt;GetContainerRecipeResponse, Getcontainerrecipe.GetContainerRecipeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a container recipe.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getcontainerrecipe.getContainerRecipe({
    containerRecipeArn: "some example string",
  });
  // TODO: Handle 'response' of type GetContainerRecipeResponse
} catch (err) {
  // TODO: Handle 'err' of type Getcontainerrecipe.GetContainerRecipeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getcontainerrecipe
  .getContainerRecipe({ containerRecipeArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetContainerRecipeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>containerRecipeArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the container recipe to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getcontainerrecipe.getContainerRecipe(request)`

- **OnSuccess**: <code>[GetContainerRecipeResponse](src/models/get-container-recipe-response.ts)</code>
- **OnError**: throws <code>[Getcontainerrecipe.GetContainerRecipeError](src/resources/getcontainerrecipe.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getcontainerrecipe.getContainerRecipe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetContainerRecipeResponse, Getcontainerrecipe.GetContainerRecipeError&gt;</code>, with `result.value` of type <code>[GetContainerRecipeResponse](src/models/get-container-recipe-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Getcontainerrecipepolicy

> Source: [Getcontainerrecipepolicy](src/resources/getcontainerrecipepolicy.ts)

<details>
<summary><code>getContainerRecipePolicy(request: Getcontainerrecipepolicy.GetContainerRecipePolicyRequest, options?: RequestOptions): ApiPromise&lt;GetContainerRecipePolicyResponse, Getcontainerrecipepolicy.GetContainerRecipePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the policy for a container recipe.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getcontainerrecipepolicy.getContainerRecipePolicy({
    containerRecipeArn: "some example string",
  });
  // TODO: Handle 'response' of type GetContainerRecipePolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Getcontainerrecipepolicy.GetContainerRecipePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getcontainerrecipepolicy
  .getContainerRecipePolicy({ containerRecipeArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetContainerRecipePolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>containerRecipeArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the container recipe for the policy being requested. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getcontainerrecipepolicy.getContainerRecipePolicy(request)`

- **OnSuccess**: <code>[GetContainerRecipePolicyResponse](src/models/get-container-recipe-policy-response.ts)</code>
- **OnError**: throws <code>[Getcontainerrecipepolicy.GetContainerRecipePolicyError](src/resources/getcontainerrecipepolicy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getcontainerrecipepolicy.getContainerRecipePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetContainerRecipePolicyResponse, Getcontainerrecipepolicy.GetContainerRecipePolicyError&gt;</code>, with `result.value` of type <code>[GetContainerRecipePolicyResponse](src/models/get-container-recipe-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Getdistributionconfiguration

> Source: [Getdistributionconfiguration](src/resources/getdistributionconfiguration.ts)

<details>
<summary><code>getDistributionConfiguration(request: Getdistributionconfiguration.GetDistributionConfigurationRequest, options?: RequestOptions): ApiPromise&lt;GetDistributionConfigurationResponse, Getdistributionconfiguration.GetDistributionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a distribution configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getdistributionconfiguration.getDistributionConfiguration({
    distributionConfigurationArn: "some example string",
  });
  // TODO: Handle 'response' of type GetDistributionConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Getdistributionconfiguration.GetDistributionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getdistributionconfiguration
  .getDistributionConfiguration({ distributionConfigurationArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDistributionConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>distributionConfigurationArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the distribution configuration that you want to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getdistributionconfiguration.getDistributionConfiguration(request)`

- **OnSuccess**: <code>[GetDistributionConfigurationResponse](src/models/get-distribution-configuration-response.ts)</code>
- **OnError**: throws <code>[Getdistributionconfiguration.GetDistributionConfigurationError](src/resources/getdistributionconfiguration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getdistributionconfiguration.getDistributionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDistributionConfigurationResponse, Getdistributionconfiguration.GetDistributionConfigurationError&gt;</code>, with `result.value` of type <code>[GetDistributionConfigurationResponse](src/models/get-distribution-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Getimage

> Source: [Getimage](src/resources/getimage.ts)

<details>
<summary><code>getImage(request: Getimage.GetImageRequest, options?: RequestOptions): ApiPromise&lt;GetImageResponse, Getimage.GetImageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves an image.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getimage.getImage({ imageBuildVersionArn: "some example string" });
  // TODO: Handle 'response' of type GetImageResponse
} catch (err) {
  // TODO: Handle 'err' of type Getimage.GetImageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getimage.getImage({ imageBuildVersionArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetImageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>imageBuildVersionArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the image that you want to get. You can specify a full build version ARN, or a version ARN with or without wildcards (x.x.x, 1.x.x, or 1.0.x). A version or wildcard ARN resolves to the latest matching build version that has reached AVAILABLE status. Builds that were later deprecated, disabled, or deleted don't resolve. To get an image in any other state, such as a failed or in-progress build, specify the full build version ARN. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getimage.getImage(request)`

- **OnSuccess**: <code>[GetImageResponse](src/models/get-image-response.ts)</code>
- **OnError**: throws <code>[Getimage.GetImageError](src/resources/getimage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getimage.getImage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetImageResponse, Getimage.GetImageError&gt;</code>, with `result.value` of type <code>[GetImageResponse](src/models/get-image-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Getimagepipeline

> Source: [Getimagepipeline](src/resources/getimagepipeline.ts)

<details>
<summary><code>getImagePipeline(request: Getimagepipeline.GetImagePipelineRequest, options?: RequestOptions): ApiPromise&lt;GetImagePipelineResponse, Getimagepipeline.GetImagePipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves an image pipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getimagepipeline.getImagePipeline({
    imagePipelineArn: "some example string",
  });
  // TODO: Handle 'response' of type GetImagePipelineResponse
} catch (err) {
  // TODO: Handle 'err' of type Getimagepipeline.GetImagePipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getimagepipeline
  .getImagePipeline({ imagePipelineArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetImagePipelineResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>imagePipelineArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the image pipeline that you want to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getimagepipeline.getImagePipeline(request)`

- **OnSuccess**: <code>[GetImagePipelineResponse](src/models/get-image-pipeline-response.ts)</code>
- **OnError**: throws <code>[Getimagepipeline.GetImagePipelineError](src/resources/getimagepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getimagepipeline.getImagePipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetImagePipelineResponse, Getimagepipeline.GetImagePipelineError&gt;</code>, with `result.value` of type <code>[GetImagePipelineResponse](src/models/get-image-pipeline-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Getimagepolicy

> Source: [Getimagepolicy](src/resources/getimagepolicy.ts)

<details>
<summary><code>getImagePolicy(request: Getimagepolicy.GetImagePolicyRequest, options?: RequestOptions): ApiPromise&lt;GetImagePolicyResponse, Getimagepolicy.GetImagePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves an image policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getimagepolicy.getImagePolicy({ imageArn: "some example string" });
  // TODO: Handle 'response' of type GetImagePolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Getimagepolicy.GetImagePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getimagepolicy.getImagePolicy({ imageArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetImagePolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>imageArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the image whose policy you want to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getimagepolicy.getImagePolicy(request)`

- **OnSuccess**: <code>[GetImagePolicyResponse](src/models/get-image-policy-response.ts)</code>
- **OnError**: throws <code>[Getimagepolicy.GetImagePolicyError](src/resources/getimagepolicy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getimagepolicy.getImagePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetImagePolicyResponse, Getimagepolicy.GetImagePolicyError&gt;</code>, with `result.value` of type <code>[GetImagePolicyResponse](src/models/get-image-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Getimagerecipe

> Source: [Getimagerecipe](src/resources/getimagerecipe.ts)

<details>
<summary><code>getImageRecipe(request: Getimagerecipe.GetImageRecipeRequest, options?: RequestOptions): ApiPromise&lt;GetImageRecipeResponse, Getimagerecipe.GetImageRecipeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves an image recipe.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getimagerecipe.getImageRecipe({ imageRecipeArn: "some example string" });
  // TODO: Handle 'response' of type GetImageRecipeResponse
} catch (err) {
  // TODO: Handle 'err' of type Getimagerecipe.GetImageRecipeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getimagerecipe
  .getImageRecipe({ imageRecipeArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetImageRecipeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>imageRecipeArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the image recipe that you want to retrieve. You can use the x wildcard in trailing version positions to retrieve the latest matching version, for example x.x.x or 1.x.x. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getimagerecipe.getImageRecipe(request)`

- **OnSuccess**: <code>[GetImageRecipeResponse](src/models/get-image-recipe-response.ts)</code>
- **OnError**: throws <code>[Getimagerecipe.GetImageRecipeError](src/resources/getimagerecipe.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getimagerecipe.getImageRecipe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetImageRecipeResponse, Getimagerecipe.GetImageRecipeError&gt;</code>, with `result.value` of type <code>[GetImageRecipeResponse](src/models/get-image-recipe-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Getimagerecipepolicy

> Source: [Getimagerecipepolicy](src/resources/getimagerecipepolicy.ts)

<details>
<summary><code>getImageRecipePolicy(request: Getimagerecipepolicy.GetImageRecipePolicyRequest, options?: RequestOptions): ApiPromise&lt;GetImageRecipePolicyResponse, Getimagerecipepolicy.GetImageRecipePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves an image recipe policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getimagerecipepolicy.getImageRecipePolicy({
    imageRecipeArn: "some example string",
  });
  // TODO: Handle 'response' of type GetImageRecipePolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Getimagerecipepolicy.GetImageRecipePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getimagerecipepolicy
  .getImageRecipePolicy({ imageRecipeArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetImageRecipePolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>imageRecipeArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the image recipe whose policy you want to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getimagerecipepolicy.getImageRecipePolicy(request)`

- **OnSuccess**: <code>[GetImageRecipePolicyResponse](src/models/get-image-recipe-policy-response.ts)</code>
- **OnError**: throws <code>[Getimagerecipepolicy.GetImageRecipePolicyError](src/resources/getimagerecipepolicy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getimagerecipepolicy.getImageRecipePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetImageRecipePolicyResponse, Getimagerecipepolicy.GetImageRecipePolicyError&gt;</code>, with `result.value` of type <code>[GetImageRecipePolicyResponse](src/models/get-image-recipe-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Getinfrastructureconfiguration

> Source: [Getinfrastructureconfiguration](src/resources/getinfrastructureconfiguration.ts)

<details>
<summary><code>getInfrastructureConfiguration(request: Getinfrastructureconfiguration.GetInfrastructureConfigurationRequest, options?: RequestOptions): ApiPromise&lt;GetInfrastructureConfigurationResponse, Getinfrastructureconfiguration.GetInfrastructureConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves an infrastructure configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getinfrastructureconfiguration.getInfrastructureConfiguration({
    infrastructureConfigurationArn: "some example string",
  });
  // TODO: Handle 'response' of type GetInfrastructureConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Getinfrastructureconfiguration.GetInfrastructureConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getinfrastructureconfiguration
  .getInfrastructureConfiguration({ infrastructureConfigurationArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetInfrastructureConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>infrastructureConfigurationArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the infrastructure configuration that you want to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getinfrastructureconfiguration.getInfrastructureConfiguration(request)`

- **OnSuccess**: <code>[GetInfrastructureConfigurationResponse](src/models/get-infrastructure-configuration-response.ts)</code>
- **OnError**: throws <code>[Getinfrastructureconfiguration.GetInfrastructureConfigurationError](src/resources/getinfrastructureconfiguration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getinfrastructureconfiguration.getInfrastructureConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetInfrastructureConfigurationResponse, Getinfrastructureconfiguration.GetInfrastructureConfigurationError&gt;</code>, with `result.value` of type <code>[GetInfrastructureConfigurationResponse](src/models/get-infrastructure-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Getworkflowexecution

> Source: [Getworkflowexecution](src/resources/getworkflowexecution.ts)

<details>
<summary><code>getWorkflowExecution(request: Getworkflowexecution.GetWorkflowExecutionRequest, options?: RequestOptions): ApiPromise&lt;GetWorkflowExecutionResponse, Getworkflowexecution.GetWorkflowExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves runtime information for a specific runtime instance of the workflow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getworkflowexecution.getWorkflowExecution({
    workflowExecutionId: "some example string",
  });
  // TODO: Handle 'response' of type GetWorkflowExecutionResponse
} catch (err) {
  // TODO: Handle 'err' of type Getworkflowexecution.GetWorkflowExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getworkflowexecution
  .getWorkflowExecution({ workflowExecutionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetWorkflowExecutionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowExecutionId</code> | <code>string</code> | Use the unique identifier for a runtime instance of the workflow to get runtime details. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getworkflowexecution.getWorkflowExecution(request)`

- **OnSuccess**: <code>[GetWorkflowExecutionResponse](src/models/get-workflow-execution-response.ts)</code>
- **OnError**: throws <code>[Getworkflowexecution.GetWorkflowExecutionError](src/resources/getworkflowexecution.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getworkflowexecution.getWorkflowExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetWorkflowExecutionResponse, Getworkflowexecution.GetWorkflowExecutionError&gt;</code>, with `result.value` of type <code>[GetWorkflowExecutionResponse](src/models/get-workflow-execution-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Getworkflowstepexecution

> Source: [Getworkflowstepexecution](src/resources/getworkflowstepexecution.ts)

<details>
<summary><code>getWorkflowStepExecution(request: Getworkflowstepexecution.GetWorkflowStepExecutionRequest, options?: RequestOptions): ApiPromise&lt;GetWorkflowStepExecutionResponse, Getworkflowstepexecution.GetWorkflowStepExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves runtime information for a specific runtime instance of the workflow step.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getworkflowstepexecution.getWorkflowStepExecution({
    stepExecutionId: "some example string",
  });
  // TODO: Handle 'response' of type GetWorkflowStepExecutionResponse
} catch (err) {
  // TODO: Handle 'err' of type Getworkflowstepexecution.GetWorkflowStepExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getworkflowstepexecution
  .getWorkflowStepExecution({ stepExecutionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetWorkflowStepExecutionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>stepExecutionId</code> | <code>string</code> | The unique identifier for the runtime instance of the workflow step that you want to get runtime details for. To get the identifiers for the steps that ran in a workflow, call ListWorkflowStepExecutions. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getworkflowstepexecution.getWorkflowStepExecution(request)`

- **OnSuccess**: <code>[GetWorkflowStepExecutionResponse](src/models/get-workflow-step-execution-response.ts)</code>
- **OnError**: throws <code>[Getworkflowstepexecution.GetWorkflowStepExecutionError](src/resources/getworkflowstepexecution.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getworkflowstepexecution.getWorkflowStepExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetWorkflowStepExecutionResponse, Getworkflowstepexecution.GetWorkflowStepExecutionError&gt;</code>, with `result.value` of type <code>[GetWorkflowStepExecutionResponse](src/models/get-workflow-step-execution-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Importcomponent

> Source: [Importcomponent](src/resources/importcomponent.ts)

<details>
<summary><code>importComponent(request?: Importcomponent.ImportComponentRequestParams, options?: RequestOptions): ApiPromise&lt;ImportComponentResponse, Importcomponent.ImportComponentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Imports a component and transforms its data into a component document. For the SHELL format, Image Builder wraps your script in a component document with a single step that runs the script.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.importcomponent.importComponent({
    body: {
      name: "my-example-imported-component",
      semanticVersion: "1.0.0",
      description: "Installs my application from an imported shell script",
      type: TypeEc2ImageBuilderImportcomponentApi.Build,
      platform: PlatformEc2ImageBuilderImportcomponentApi.Linux,
      data: "sudo yum update -y\nsudo yum -y install my-app\n",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE88888",
    },
  });
  // TODO: Handle 'response' of type ImportComponentResponse
} catch (err) {
  // TODO: Handle 'err' of type Importcomponent.ImportComponentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.importcomponent
  .importComponent({
    body: {
      name: "my-example-imported-component",
      semanticVersion: "1.0.0",
      description: "Installs my application from an imported shell script",
      type: TypeEc2ImageBuilderImportcomponentApi.Build,
      platform: PlatformEc2ImageBuilderImportcomponentApi.Linux,
      data: "sudo yum update -y\nsudo yum -y install my-app\n",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE88888",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ImportComponentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ImportComponentRequest](src/models/import-component-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.importcomponent.importComponent(request)`

- **OnSuccess**: <code>[ImportComponentResponse](src/models/import-component-response.ts)</code>
- **OnError**: throws <code>[Importcomponent.ImportComponentError](src/resources/importcomponent.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.importcomponent.importComponent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ImportComponentResponse, Importcomponent.ImportComponentError&gt;</code>, with `result.value` of type <code>[ImportComponentResponse](src/models/import-component-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Importvmimage

> Source: [Importvmimage](src/resources/importvmimage.ts)

<details>
<summary><code>importVmImage(request?: Importvmimage.ImportVmImageRequestParams, options?: RequestOptions): ApiPromise&lt;ImportVmImageResponse, Importvmimage.ImportVmImageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Image Builder image resource from an Amazon EC2 VM import task. The response returns as soon as Image Builder creates the image resource in the PENDING state. Image Builder then monitors the import task asynchronously. When the task completes, Image Builder records the AMI that it produced as the new image's output resource and marks the image AVAILABLE. You can then use the imported image as the base image for your recipes. To create the VM import task, use the Amazon EC2 API ImportImage operation, or the import-image CLI command.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.importvmimage.importVmImage({
    body: {
      name: "my-example-imported-image",
      semanticVersion: "1.0.0",
      platform: PlatformEc2ImageBuilderImportvmimageApi.Linux,
      osVersion: "Amazon Linux 2",
      vmImportTaskId: "import-ami-1234567890abcdef0",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE00000",
    },
  });
  // TODO: Handle 'response' of type ImportVmImageResponse
} catch (err) {
  // TODO: Handle 'err' of type Importvmimage.ImportVmImageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.importvmimage
  .importVmImage({
    body: {
      name: "my-example-imported-image",
      semanticVersion: "1.0.0",
      platform: PlatformEc2ImageBuilderImportvmimageApi.Linux,
      osVersion: "Amazon Linux 2",
      vmImportTaskId: "import-ami-1234567890abcdef0",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE00000",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ImportVmImageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ImportVmImageRequest](src/models/import-vm-image-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.importvmimage.importVmImage(request)`

- **OnSuccess**: <code>[ImportVmImageResponse](src/models/import-vm-image-response.ts)</code>
- **OnError**: throws <code>[Importvmimage.ImportVmImageError](src/resources/importvmimage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.importvmimage.importVmImage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ImportVmImageResponse, Importvmimage.ImportVmImageError&gt;</code>, with `result.value` of type <code>[ImportVmImageResponse](src/models/import-vm-image-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ListComponents

> Source: [ListComponents](src/resources/list-components.ts)

<details>
<summary><code>listComponents(request?: ListComponents.ListComponentsRequestParams, options?: RequestOptions): ApiPromise&lt;ListComponentsResponse, ListComponents.ListComponentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the list of components that you have access to. By default, the response doesn't include components in the DEPRECATED state. To list deprecated components, use the status filter with the value DEPRECATED. The semantic version has four nodes: ../. You can assign values for the first three, and can filter on all of them. Filtering: You can use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listComponents.listComponents({
    body: { owner: Owner.Self, filters: [{ name: "platform", values: ["Linux"] }] },
  });
  // TODO: Handle 'response' of type ListComponentsResponse
} catch (err) {
  // TODO: Handle 'err' of type ListComponents.ListComponentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listComponents
  .listComponents({ body: { owner: Owner.Self, filters: [{ name: "platform", values: ["Linux"] }] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListComponentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListComponentsRequest](src/models/list-components-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listComponents.listComponents(request)`

- **OnSuccess**: <code>[ListComponentsResponse](src/models/list-components-response.ts)</code>
- **OnError**: throws <code>[ListComponents.ListComponentsError](src/resources/list-components.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listComponents.listComponents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListComponentsResponse, ListComponents.ListComponentsError&gt;</code>, with `result.value` of type <code>[ListComponentsResponse](src/models/list-components-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ListImages

> Source: [ListImages](src/resources/list-images.ts)

<details>
<summary><code>listImages(request?: ListImages.ListImagesRequestParams, options?: RequestOptions): ApiPromise&lt;ListImagesResponse, ListImages.ListImagesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the list of images that you have access to.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listImages.listImages({
    body: { owner: OwnerEc2ImageBuilderListImagesApi.Self, byName: false },
  });
  // TODO: Handle 'response' of type ListImagesResponse
} catch (err) {
  // TODO: Handle 'err' of type ListImages.ListImagesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listImages
  .listImages({ body: { owner: OwnerEc2ImageBuilderListImagesApi.Self, byName: false } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListImagesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListImagesRequest](src/models/list-images-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listImages.listImages(request)`

- **OnSuccess**: <code>[ListImagesResponse](src/models/list-images-response.ts)</code>
- **OnError**: throws <code>[ListImages.ListImagesError](src/resources/list-images.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listImages.listImages(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListImagesResponse, ListImages.ListImagesError&gt;</code>, with `result.value` of type <code>[ListImagesResponse](src/models/list-images-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Listcomponentbuildversions

> Source: [Listcomponentbuildversions](src/resources/listcomponentbuildversions.ts)

<details>
<summary><code>listComponentBuildVersions(request?: Listcomponentbuildversions.ListComponentBuildVersionsRequestParams, options?: RequestOptions): ApiPromise&lt;ListComponentBuildVersionsResponse, Listcomponentbuildversions.ListComponentBuildVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of component build versions for the specified component version ARN. You can only list build versions for components that your account owns. Deprecated build versions aren't included in the results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listcomponentbuildversions.listComponentBuildVersions({
    body: {
      componentVersionArn: "arn:aws:imagebuilder:us-west-2:111122223333:component/my-example-component/1.0.0",
    },
  });
  // TODO: Handle 'response' of type ListComponentBuildVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Listcomponentbuildversions.ListComponentBuildVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listcomponentbuildversions
  .listComponentBuildVersions({
    body: {
      componentVersionArn: "arn:aws:imagebuilder:us-west-2:111122223333:component/my-example-component/1.0.0",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListComponentBuildVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListComponentBuildVersionsRequest](src/models/list-component-build-versions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listcomponentbuildversions.listComponentBuildVersions(request)`

- **OnSuccess**: <code>[ListComponentBuildVersionsResponse](src/models/list-component-build-versions-response.ts)</code>
- **OnError**: throws <code>[Listcomponentbuildversions.ListComponentBuildVersionsError](src/resources/listcomponentbuildversions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listcomponentbuildversions.listComponentBuildVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListComponentBuildVersionsResponse, Listcomponentbuildversions.ListComponentBuildVersionsError&gt;</code>, with `result.value` of type <code>[ListComponentBuildVersionsResponse](src/models/list-component-build-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Listcontainerrecipes

> Source: [Listcontainerrecipes](src/resources/listcontainerrecipes.ts)

<details>
<summary><code>listContainerRecipes(request?: Listcontainerrecipes.ListContainerRecipesRequestParams, options?: RequestOptions): ApiPromise&lt;ListContainerRecipesResponse, Listcontainerrecipes.ListContainerRecipesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of container recipes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listcontainerrecipes.listContainerRecipes({
    body: { owner: OwnerEc2ImageBuilderListcontainerrecipesApi.Self },
  });
  // TODO: Handle 'response' of type ListContainerRecipesResponse
} catch (err) {
  // TODO: Handle 'err' of type Listcontainerrecipes.ListContainerRecipesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listcontainerrecipes
  .listContainerRecipes({ body: { owner: OwnerEc2ImageBuilderListcontainerrecipesApi.Self } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListContainerRecipesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListContainerRecipesRequest](src/models/list-container-recipes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listcontainerrecipes.listContainerRecipes(request)`

- **OnSuccess**: <code>[ListContainerRecipesResponse](src/models/list-container-recipes-response.ts)</code>
- **OnError**: throws <code>[Listcontainerrecipes.ListContainerRecipesError](src/resources/listcontainerrecipes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listcontainerrecipes.listContainerRecipes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListContainerRecipesResponse, Listcontainerrecipes.ListContainerRecipesError&gt;</code>, with `result.value` of type <code>[ListContainerRecipesResponse](src/models/list-container-recipes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Listdistributionconfigurations

> Source: [Listdistributionconfigurations](src/resources/listdistributionconfigurations.ts)

<details>
<summary><code>listDistributionConfigurations(request?: Listdistributionconfigurations.ListDistributionConfigurationsRequestParams, options?: RequestOptions): ApiPromise&lt;ListDistributionConfigurationsResponse, Listdistributionconfigurations.ListDistributionConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of distribution configurations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listdistributionconfigurations.listDistributionConfigurations({
    body: { filters: [{ name: "name", values: ["my-example-distribution-configuration"] }] },
  });
  // TODO: Handle 'response' of type ListDistributionConfigurationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Listdistributionconfigurations.ListDistributionConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listdistributionconfigurations
  .listDistributionConfigurations({
    body: { filters: [{ name: "name", values: ["my-example-distribution-configuration"] }] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDistributionConfigurationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListDistributionConfigurationsRequest](src/models/list-distribution-configurations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listdistributionconfigurations.listDistributionConfigurations(request)`

- **OnSuccess**: <code>[ListDistributionConfigurationsResponse](src/models/list-distribution-configurations-response.ts)</code>
- **OnError**: throws <code>[Listdistributionconfigurations.ListDistributionConfigurationsError](src/resources/listdistributionconfigurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listdistributionconfigurations.listDistributionConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDistributionConfigurationsResponse, Listdistributionconfigurations.ListDistributionConfigurationsError&gt;</code>, with `result.value` of type <code>[ListDistributionConfigurationsResponse](src/models/list-distribution-configurations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Listimagebuildversions

> Source: [Listimagebuildversions](src/resources/listimagebuildversions.ts)

<details>
<summary><code>listImageBuildVersions(request?: Listimagebuildversions.ListImageBuildVersionsRequestParams, options?: RequestOptions): ApiPromise&lt;ListImageBuildVersionsResponse, Listimagebuildversions.ListImageBuildVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of image build versions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listimagebuildversions.listImageBuildVersions({
    body: { imageVersionArn: "arn:aws:imagebuilder:us-west-2:111122223333:image/my-example-recipe/1.0.0" },
  });
  // TODO: Handle 'response' of type ListImageBuildVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Listimagebuildversions.ListImageBuildVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listimagebuildversions
  .listImageBuildVersions({
    body: { imageVersionArn: "arn:aws:imagebuilder:us-west-2:111122223333:image/my-example-recipe/1.0.0" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListImageBuildVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListImageBuildVersionsRequest](src/models/list-image-build-versions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listimagebuildversions.listImageBuildVersions(request)`

- **OnSuccess**: <code>[ListImageBuildVersionsResponse](src/models/list-image-build-versions-response.ts)</code>
- **OnError**: throws <code>[Listimagebuildversions.ListImageBuildVersionsError](src/resources/listimagebuildversions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listimagebuildversions.listImageBuildVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListImageBuildVersionsResponse, Listimagebuildversions.ListImageBuildVersionsError&gt;</code>, with `result.value` of type <code>[ListImageBuildVersionsResponse](src/models/list-image-build-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Listimagepackages

> Source: [Listimagepackages](src/resources/listimagepackages.ts)

<details>
<summary><code>listImagePackages(request?: Listimagepackages.ListImagePackagesRequestParams, options?: RequestOptions): ApiPromise&lt;ListImagePackagesResponse, Listimagepackages.ListImagePackagesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the packages that are associated with an image build version, as determined by Amazon Web Services Systems Manager Inventory at build time.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listimagepackages.listImagePackages({
    body: {
      imageBuildVersionArn: "arn:aws:imagebuilder:us-west-2:111122223333:image/my-example-recipe/1.0.0/1",
    },
  });
  // TODO: Handle 'response' of type ListImagePackagesResponse
} catch (err) {
  // TODO: Handle 'err' of type Listimagepackages.ListImagePackagesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listimagepackages
  .listImagePackages({
    body: {
      imageBuildVersionArn: "arn:aws:imagebuilder:us-west-2:111122223333:image/my-example-recipe/1.0.0/1",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListImagePackagesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListImagePackagesRequest](src/models/list-image-packages-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listimagepackages.listImagePackages(request)`

- **OnSuccess**: <code>[ListImagePackagesResponse](src/models/list-image-packages-response.ts)</code>
- **OnError**: throws <code>[Listimagepackages.ListImagePackagesError](src/resources/listimagepackages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listimagepackages.listImagePackages(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListImagePackagesResponse, Listimagepackages.ListImagePackagesError&gt;</code>, with `result.value` of type <code>[ListImagePackagesResponse](src/models/list-image-packages-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Listimagepipelineimages

> Source: [Listimagepipelineimages](src/resources/listimagepipelineimages.ts)

<details>
<summary><code>listImagePipelineImages(request?: Listimagepipelineimages.ListImagePipelineImagesRequestParams, options?: RequestOptions): ApiPromise&lt;ListImagePipelineImagesResponse, Listimagepipelineimages.ListImagePipelineImagesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of images created by the specified pipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listimagepipelineimages.listImagePipelineImages({
    body: {
      imagePipelineArn: "arn:aws:imagebuilder:us-west-2:111122223333:image-pipeline/my-example-pipeline",
    },
  });
  // TODO: Handle 'response' of type ListImagePipelineImagesResponse
} catch (err) {
  // TODO: Handle 'err' of type Listimagepipelineimages.ListImagePipelineImagesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listimagepipelineimages
  .listImagePipelineImages({
    body: {
      imagePipelineArn: "arn:aws:imagebuilder:us-west-2:111122223333:image-pipeline/my-example-pipeline",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListImagePipelineImagesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListImagePipelineImagesRequest](src/models/list-image-pipeline-images-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listimagepipelineimages.listImagePipelineImages(request)`

- **OnSuccess**: <code>[ListImagePipelineImagesResponse](src/models/list-image-pipeline-images-response.ts)</code>
- **OnError**: throws <code>[Listimagepipelineimages.ListImagePipelineImagesError](src/resources/listimagepipelineimages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listimagepipelineimages.listImagePipelineImages(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListImagePipelineImagesResponse, Listimagepipelineimages.ListImagePipelineImagesError&gt;</code>, with `result.value` of type <code>[ListImagePipelineImagesResponse](src/models/list-image-pipeline-images-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Listimagepipelines

> Source: [Listimagepipelines](src/resources/listimagepipelines.ts)

<details>
<summary><code>listImagePipelines(request?: Listimagepipelines.ListImagePipelinesRequestParams, options?: RequestOptions): ApiPromise&lt;ListImagePipelinesResponse, Listimagepipelines.ListImagePipelinesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of image pipelines.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listimagepipelines.listImagePipelines({
    body: { filters: [{ name: "name", values: ["my-example-pipeline"] }] },
  });
  // TODO: Handle 'response' of type ListImagePipelinesResponse
} catch (err) {
  // TODO: Handle 'err' of type Listimagepipelines.ListImagePipelinesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listimagepipelines
  .listImagePipelines({ body: { filters: [{ name: "name", values: ["my-example-pipeline"] }] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListImagePipelinesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListImagePipelinesRequest](src/models/list-image-pipelines-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listimagepipelines.listImagePipelines(request)`

- **OnSuccess**: <code>[ListImagePipelinesResponse](src/models/list-image-pipelines-response.ts)</code>
- **OnError**: throws <code>[Listimagepipelines.ListImagePipelinesError](src/resources/listimagepipelines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listimagepipelines.listImagePipelines(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListImagePipelinesResponse, Listimagepipelines.ListImagePipelinesError&gt;</code>, with `result.value` of type <code>[ListImagePipelinesResponse](src/models/list-image-pipelines-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Listimagerecipes

> Source: [Listimagerecipes](src/resources/listimagerecipes.ts)

<details>
<summary><code>listImageRecipes(request?: Listimagerecipes.ListImageRecipesRequestParams, options?: RequestOptions): ApiPromise&lt;ListImageRecipesResponse, Listimagerecipes.ListImageRecipesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of image recipes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listimagerecipes.listImageRecipes({
    body: { owner: OwnerEc2ImageBuilderListimagerecipesApi.Self },
  });
  // TODO: Handle 'response' of type ListImageRecipesResponse
} catch (err) {
  // TODO: Handle 'err' of type Listimagerecipes.ListImageRecipesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listimagerecipes
  .listImageRecipes({ body: { owner: OwnerEc2ImageBuilderListimagerecipesApi.Self } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListImageRecipesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListImageRecipesRequest](src/models/list-image-recipes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listimagerecipes.listImageRecipes(request)`

- **OnSuccess**: <code>[ListImageRecipesResponse](src/models/list-image-recipes-response.ts)</code>
- **OnError**: throws <code>[Listimagerecipes.ListImageRecipesError](src/resources/listimagerecipes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listimagerecipes.listImageRecipes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListImageRecipesResponse, Listimagerecipes.ListImageRecipesError&gt;</code>, with `result.value` of type <code>[ListImageRecipesResponse](src/models/list-image-recipes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Listimagescanfindingaggregations

> Source: [Listimagescanfindingaggregations](src/resources/listimagescanfindingaggregations.ts)

<details>
<summary><code>listImageScanFindingAggregations(request?: Listimagescanfindingaggregations.ListImageScanFindingAggregationsRequestParams, options?: RequestOptions): ApiPromise&lt;ListImageScanFindingAggregationsResponse, Listimagescanfindingaggregations.ListImageScanFindingAggregationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of image scan aggregations for your account. You can filter by the type of key that Image Builder uses to group results. For example, if you want to get a list of findings by severity level for one of your pipelines, you might specify your pipeline with the imagePipelineArn filter. If you don't specify a filter, Image Builder returns an aggregation for your account. To streamline results, you can use the following filters in your request: imageBuildVersionArn imagePipelineArn vulnerabilityId

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listimagescanfindingaggregations.listImageScanFindingAggregations({
    body: {
      filter: {
        name: "imagePipelineArn",
        values: ["arn:aws:imagebuilder:us-west-2:111122223333:image-pipeline/my-example-pipeline"],
      },
    },
  });
  // TODO: Handle 'response' of type ListImageScanFindingAggregationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Listimagescanfindingaggregations.ListImageScanFindingAggregationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listimagescanfindingaggregations
  .listImageScanFindingAggregations({
    body: {
      filter: {
        name: "imagePipelineArn",
        values: ["arn:aws:imagebuilder:us-west-2:111122223333:image-pipeline/my-example-pipeline"],
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListImageScanFindingAggregationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListImageScanFindingAggregationsRequest](src/models/list-image-scan-finding-aggregations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listimagescanfindingaggregations.listImageScanFindingAggregations(request)`

- **OnSuccess**: <code>[ListImageScanFindingAggregationsResponse](src/models/list-image-scan-finding-aggregations-response.ts)</code>
- **OnError**: throws <code>[Listimagescanfindingaggregations.ListImageScanFindingAggregationsError](src/resources/listimagescanfindingaggregations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listimagescanfindingaggregations.listImageScanFindingAggregations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListImageScanFindingAggregationsResponse, Listimagescanfindingaggregations.ListImageScanFindingAggregationsError&gt;</code>, with `result.value` of type <code>[ListImageScanFindingAggregationsResponse](src/models/list-image-scan-finding-aggregations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Listimagescanfindings

> Source: [Listimagescanfindings](src/resources/listimagescanfindings.ts)

<details>
<summary><code>listImageScanFindings(request?: Listimagescanfindings.ListImageScanFindingsRequestParams, options?: RequestOptions): ApiPromise&lt;ListImageScanFindingsResponse, Listimagescanfindings.ListImageScanFindingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of image scan findings for your account. Amazon Inspector generates the findings when it scans images that have scanning enabled.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listimagescanfindings.listImageScanFindings({
    body: {
      filters: [
        {
          name: "imageBuildVersionArn",
          values: ["arn:aws:imagebuilder:us-west-2:111122223333:image/my-example-recipe/1.0.0/1"],
        },
      ],
    },
  });
  // TODO: Handle 'response' of type ListImageScanFindingsResponse
} catch (err) {
  // TODO: Handle 'err' of type Listimagescanfindings.ListImageScanFindingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listimagescanfindings
  .listImageScanFindings({
    body: {
      filters: [
        {
          name: "imageBuildVersionArn",
          values: ["arn:aws:imagebuilder:us-west-2:111122223333:image/my-example-recipe/1.0.0/1"],
        },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListImageScanFindingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListImageScanFindingsRequest](src/models/list-image-scan-findings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listimagescanfindings.listImageScanFindings(request)`

- **OnSuccess**: <code>[ListImageScanFindingsResponse](src/models/list-image-scan-findings-response.ts)</code>
- **OnError**: throws <code>[Listimagescanfindings.ListImageScanFindingsError](src/resources/listimagescanfindings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listimagescanfindings.listImageScanFindings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListImageScanFindingsResponse, Listimagescanfindings.ListImageScanFindingsError&gt;</code>, with `result.value` of type <code>[ListImageScanFindingsResponse](src/models/list-image-scan-findings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Listinfrastructureconfigurations

> Source: [Listinfrastructureconfigurations](src/resources/listinfrastructureconfigurations.ts)

<details>
<summary><code>listInfrastructureConfigurations(request?: Listinfrastructureconfigurations.ListInfrastructureConfigurationsRequestParams, options?: RequestOptions): ApiPromise&lt;ListInfrastructureConfigurationsResponse, Listinfrastructureconfigurations.ListInfrastructureConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of infrastructure configurations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listinfrastructureconfigurations.listInfrastructureConfigurations({
    body: { filters: [{ name: "name", values: ["my-example-infrastructure-configuration"] }] },
  });
  // TODO: Handle 'response' of type ListInfrastructureConfigurationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Listinfrastructureconfigurations.ListInfrastructureConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listinfrastructureconfigurations
  .listInfrastructureConfigurations({
    body: { filters: [{ name: "name", values: ["my-example-infrastructure-configuration"] }] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListInfrastructureConfigurationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListInfrastructureConfigurationsRequest](src/models/list-infrastructure-configurations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listinfrastructureconfigurations.listInfrastructureConfigurations(request)`

- **OnSuccess**: <code>[ListInfrastructureConfigurationsResponse](src/models/list-infrastructure-configurations-response.ts)</code>
- **OnError**: throws <code>[Listinfrastructureconfigurations.ListInfrastructureConfigurationsError](src/resources/listinfrastructureconfigurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listinfrastructureconfigurations.listInfrastructureConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListInfrastructureConfigurationsResponse, Listinfrastructureconfigurations.ListInfrastructureConfigurationsError&gt;</code>, with `result.value` of type <code>[ListInfrastructureConfigurationsResponse](src/models/list-infrastructure-configurations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Listworkflowexecutions

> Source: [Listworkflowexecutions](src/resources/listworkflowexecutions.ts)

<details>
<summary><code>listWorkflowExecutions(request?: Listworkflowexecutions.ListWorkflowExecutionsRequestParams, options?: RequestOptions): ApiPromise&lt;ListWorkflowExecutionsResponse, Listworkflowexecutions.ListWorkflowExecutionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of workflow runtime instance metadata objects for a specific image build version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listworkflowexecutions.listWorkflowExecutions({
    body: {
      imageBuildVersionArn: "arn:aws:imagebuilder:us-west-2:111122223333:image/my-example-recipe/1.0.0/1",
    },
  });
  // TODO: Handle 'response' of type ListWorkflowExecutionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Listworkflowexecutions.ListWorkflowExecutionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listworkflowexecutions
  .listWorkflowExecutions({
    body: {
      imageBuildVersionArn: "arn:aws:imagebuilder:us-west-2:111122223333:image/my-example-recipe/1.0.0/1",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListWorkflowExecutionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListWorkflowExecutionsRequest](src/models/list-workflow-executions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listworkflowexecutions.listWorkflowExecutions(request)`

- **OnSuccess**: <code>[ListWorkflowExecutionsResponse](src/models/list-workflow-executions-response.ts)</code>
- **OnError**: throws <code>[Listworkflowexecutions.ListWorkflowExecutionsError](src/resources/listworkflowexecutions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listworkflowexecutions.listWorkflowExecutions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListWorkflowExecutionsResponse, Listworkflowexecutions.ListWorkflowExecutionsError&gt;</code>, with `result.value` of type <code>[ListWorkflowExecutionsResponse](src/models/list-workflow-executions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Listworkflowstepexecutions

> Source: [Listworkflowstepexecutions](src/resources/listworkflowstepexecutions.ts)

<details>
<summary><code>listWorkflowStepExecutions(request?: Listworkflowstepexecutions.ListWorkflowStepExecutionsRequestParams, options?: RequestOptions): ApiPromise&lt;ListWorkflowStepExecutionsResponse, Listworkflowstepexecutions.ListWorkflowStepExecutionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns runtime data for each step in a runtime instance of the workflow that you specify in the request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listworkflowstepexecutions.listWorkflowStepExecutions({
    body: { workflowExecutionId: "wf-165b1cb6-3a62-4618-a021-94ddcbe32908" },
  });
  // TODO: Handle 'response' of type ListWorkflowStepExecutionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Listworkflowstepexecutions.ListWorkflowStepExecutionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listworkflowstepexecutions
  .listWorkflowStepExecutions({ body: { workflowExecutionId: "wf-165b1cb6-3a62-4618-a021-94ddcbe32908" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListWorkflowStepExecutionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListWorkflowStepExecutionsRequest](src/models/list-workflow-step-executions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listworkflowstepexecutions.listWorkflowStepExecutions(request)`

- **OnSuccess**: <code>[ListWorkflowStepExecutionsResponse](src/models/list-workflow-step-executions-response.ts)</code>
- **OnError**: throws <code>[Listworkflowstepexecutions.ListWorkflowStepExecutionsError](src/resources/listworkflowstepexecutions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listworkflowstepexecutions.listWorkflowStepExecutions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListWorkflowStepExecutionsResponse, Listworkflowstepexecutions.ListWorkflowStepExecutionsError&gt;</code>, with `result.value` of type <code>[ListWorkflowStepExecutionsResponse](src/models/list-workflow-step-executions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>cancelLifecycleExecution(request?: Operations.CancelLifecycleExecutionRequestParams, options?: RequestOptions): ApiPromise&lt;CancelLifecycleExecutionResponse, Operations.CancelLifecycleExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a lifecycle execution – a single run of lifecycle actions that a lifecycle policy or a StartResourceStateUpdate request started. You can only cancel an execution that hasn't reached a terminal state. Cancellation is asynchronous and doesn't undo completed lifecycle actions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.cancelLifecycleExecution({
    body: {
      lifecycleExecutionId: "lce-401aefc3-a829-46f6-8fc2-91497988a503",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE97531",
    },
  });
  // TODO: Handle 'response' of type CancelLifecycleExecutionResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CancelLifecycleExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .cancelLifecycleExecution({
    body: {
      lifecycleExecutionId: "lce-401aefc3-a829-46f6-8fc2-91497988a503",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE97531",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelLifecycleExecutionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CancelLifecycleExecutionRequest](src/models/cancel-lifecycle-execution-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.cancelLifecycleExecution(request)`

- **OnSuccess**: <code>[CancelLifecycleExecutionResponse](src/models/cancel-lifecycle-execution-response.ts)</code>
- **OnError**: throws <code>[Operations.CancelLifecycleExecutionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.cancelLifecycleExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelLifecycleExecutionResponse, Operations.CancelLifecycleExecutionError&gt;</code>, with `result.value` of type <code>[CancelLifecycleExecutionResponse](src/models/cancel-lifecycle-execution-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createLifecyclePolicy(request?: Operations.CreateLifecyclePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;CreateLifecyclePolicyResponse, Operations.CreateLifecyclePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a lifecycle policy resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createLifecyclePolicy({
    body: {
      name: "my-example-lifecycle-policy",
      executionRole: "arn:aws:iam::111122223333:role/my-example-lifecycle-role",
      resourceType: ResourceTypeCreateLifecyclePolicyRequest.AmiImage,
      policyDetails: [
        {
          action: { type: TypeEc2ImageBuilderOperationsApi.Delete },
          filter: { type: TypeLifecyclePolicyDetailFilter.Age, value: 6, unit: Unit.Months },
        },
      ],
      resourceSelection: { tagMap: { Environment: "test" } },
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE13579",
    },
  });
  // TODO: Handle 'response' of type CreateLifecyclePolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateLifecyclePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createLifecyclePolicy({
    body: {
      name: "my-example-lifecycle-policy",
      executionRole: "arn:aws:iam::111122223333:role/my-example-lifecycle-role",
      resourceType: ResourceTypeCreateLifecyclePolicyRequest.AmiImage,
      policyDetails: [
        {
          action: { type: TypeEc2ImageBuilderOperationsApi.Delete },
          filter: { type: TypeLifecyclePolicyDetailFilter.Age, value: 6, unit: Unit.Months },
        },
      ],
      resourceSelection: { tagMap: { Environment: "test" } },
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE13579",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateLifecyclePolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateLifecyclePolicyRequest](src/models/create-lifecycle-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createLifecyclePolicy(request)`

- **OnSuccess**: <code>[CreateLifecyclePolicyResponse](src/models/create-lifecycle-policy-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateLifecyclePolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createLifecyclePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateLifecyclePolicyResponse, Operations.CreateLifecyclePolicyError&gt;</code>, with `result.value` of type <code>[CreateLifecyclePolicyResponse](src/models/create-lifecycle-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createWorkflow(request?: Operations.CreateWorkflowRequestParams, options?: RequestOptions): ApiPromise&lt;CreateWorkflowResponse, Operations.CreateWorkflowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new workflow or a new version of an existing workflow. If a workflow with the same name and semantic version already exists, and your request changes its configuration, Image Builder creates a new build version. If the configuration is identical to the latest build version, the request fails because that workflow configuration already exists.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createWorkflow({
    body: {
      name: "my-example-workflow",
      semanticVersion: "1.0.0",
      description: "Workflow to build an AMI",
      data: "name: my-example-workflow\ndescription: Workflow to build an AMI\nschemaVersion: 1.0\nsteps:\n  - name: LaunchBuildInstance\n    action: LaunchInstance\n    onFailure: Abort\n    inputs:\n      waitFor: ssmAgent\n  - name: ApplyBuildComponents\n    action: ExecuteComponents\n    onFailure: Abort\n    inputs:\n      instanceId.$: $.stepOutputs.LaunchBuildInstance.instanceId\n  - name: CreateOutputAMI\n    action: CreateImage\n    onFailure: Abort\n    inputs:\n      instanceId.$: $.stepOutputs.LaunchBuildInstance.instanceId\n  - name: TerminateBuildInstance\n    action: TerminateInstance\n    onFailure: Continue\n    inputs:\n      instanceId.$: $.stepOutputs.LaunchBuildInstance.instanceId\n",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE54321",
      type: TypeCreateWorkflowRequest.Build,
    },
  });
  // TODO: Handle 'response' of type CreateWorkflowResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateWorkflowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createWorkflow({
    body: {
      name: "my-example-workflow",
      semanticVersion: "1.0.0",
      description: "Workflow to build an AMI",
      data: "name: my-example-workflow\ndescription: Workflow to build an AMI\nschemaVersion: 1.0\nsteps:\n  - name: LaunchBuildInstance\n    action: LaunchInstance\n    onFailure: Abort\n    inputs:\n      waitFor: ssmAgent\n  - name: ApplyBuildComponents\n    action: ExecuteComponents\n    onFailure: Abort\n    inputs:\n      instanceId.$: $.stepOutputs.LaunchBuildInstance.instanceId\n  - name: CreateOutputAMI\n    action: CreateImage\n    onFailure: Abort\n    inputs:\n      instanceId.$: $.stepOutputs.LaunchBuildInstance.instanceId\n  - name: TerminateBuildInstance\n    action: TerminateInstance\n    onFailure: Continue\n    inputs:\n      instanceId.$: $.stepOutputs.LaunchBuildInstance.instanceId\n",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE54321",
      type: TypeCreateWorkflowRequest.Build,
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateWorkflowResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateWorkflowRequest](src/models/create-workflow-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createWorkflow(request)`

- **OnSuccess**: <code>[CreateWorkflowResponse](src/models/create-workflow-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateWorkflowError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createWorkflow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateWorkflowResponse, Operations.CreateWorkflowError&gt;</code>, with `result.value` of type <code>[CreateWorkflowResponse](src/models/create-workflow-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLifecyclePolicy(request: Operations.DeleteLifecyclePolicyRequest, options?: RequestOptions): ApiPromise&lt;DeleteLifecyclePolicyResponse, Operations.DeleteLifecyclePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified lifecycle policy resource. Deleting the policy removes its schedule, so no further lifecycle runs occur for that policy. If a lifecycle execution is in progress for the policy, Image Builder cancels it. Deletion doesn't revert actions that the policy already applied to your resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteLifecyclePolicy({
    lifecyclePolicyArn: "some example string",
  });
  // TODO: Handle 'response' of type DeleteLifecyclePolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteLifecyclePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteLifecyclePolicy({ lifecyclePolicyArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteLifecyclePolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>lifecyclePolicyArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the lifecycle policy resource to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteLifecyclePolicy(request)`

- **OnSuccess**: <code>[DeleteLifecyclePolicyResponse](src/models/delete-lifecycle-policy-response.ts)</code>
- **OnError**: throws <code>[Operations.DeleteLifecyclePolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteLifecyclePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteLifecyclePolicyResponse, Operations.DeleteLifecyclePolicyError&gt;</code>, with `result.value` of type <code>[DeleteLifecyclePolicyResponse](src/models/delete-lifecycle-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWorkflow(request: Operations.DeleteWorkflowRequest, options?: RequestOptions): ApiPromise&lt;DeleteWorkflowResponse, Operations.DeleteWorkflowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specific workflow resource. You can't delete a workflow build version while an image pipeline references it. The request fails with ResourceDependencyException.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteWorkflow({ workflowBuildVersionArn: "some example string" });
  // TODO: Handle 'response' of type DeleteWorkflowResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteWorkflowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteWorkflow({ workflowBuildVersionArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteWorkflowResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowBuildVersionArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the workflow resource to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteWorkflow(request)`

- **OnSuccess**: <code>[DeleteWorkflowResponse](src/models/delete-workflow-response.ts)</code>
- **OnError**: throws <code>[Operations.DeleteWorkflowError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteWorkflow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteWorkflowResponse, Operations.DeleteWorkflowError&gt;</code>, with `result.value` of type <code>[DeleteWorkflowResponse](src/models/delete-workflow-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>distributeImage(request?: Operations.DistributeImageRequestParams, options?: RequestOptions): ApiPromise&lt;DistributeImageResponse, Operations.DistributeImageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Distributes an existing AMI to target Regions and accounts without running the full image build process. This operation only runs the distribution phase on an image that has already been built.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.distributeImage({
    body: {
      sourceImage: "ami-1234567890abcdef0",
      distributionConfigurationArn:
        "arn:aws:imagebuilder:us-west-2:111122223333:distribution-configuration/my-example-distribution-configuration",
      executionRole:
        "arn:aws:iam::111122223333:role/aws-service-role/imagebuilder.amazonaws.com/AWSServiceRoleForImageBuilder",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE86420",
    },
  });
  // TODO: Handle 'response' of type DistributeImageResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DistributeImageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .distributeImage({
    body: {
      sourceImage: "ami-1234567890abcdef0",
      distributionConfigurationArn:
        "arn:aws:imagebuilder:us-west-2:111122223333:distribution-configuration/my-example-distribution-configuration",
      executionRole:
        "arn:aws:iam::111122223333:role/aws-service-role/imagebuilder.amazonaws.com/AWSServiceRoleForImageBuilder",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE86420",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DistributeImageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DistributeImageRequest](src/models/distribute-image-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.distributeImage(request)`

- **OnSuccess**: <code>[DistributeImageResponse](src/models/distribute-image-response.ts)</code>
- **OnError**: throws <code>[Operations.DistributeImageError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.distributeImage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DistributeImageResponse, Operations.DistributeImageError&gt;</code>, with `result.value` of type <code>[DistributeImageResponse](src/models/distribute-image-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLifecycleExecution(request: Operations.GetLifecycleExecutionRequest, options?: RequestOptions): ApiPromise&lt;GetLifecycleExecutionResponse, Operations.GetLifecycleExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves runtime information for a lifecycle execution – a single run of lifecycle actions that a lifecycle policy or a StartResourceStateUpdate request started.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getLifecycleExecution({
    lifecycleExecutionId: "some example string",
  });
  // TODO: Handle 'response' of type GetLifecycleExecutionResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetLifecycleExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getLifecycleExecution({ lifecycleExecutionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetLifecycleExecutionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>lifecycleExecutionId</code> | <code>string</code> | The unique identifier for a runtime instance of the lifecycle policy. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getLifecycleExecution(request)`

- **OnSuccess**: <code>[GetLifecycleExecutionResponse](src/models/get-lifecycle-execution-response.ts)</code>
- **OnError**: throws <code>[Operations.GetLifecycleExecutionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getLifecycleExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetLifecycleExecutionResponse, Operations.GetLifecycleExecutionError&gt;</code>, with `result.value` of type <code>[GetLifecycleExecutionResponse](src/models/get-lifecycle-execution-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLifecyclePolicy(request: Operations.GetLifecyclePolicyRequest, options?: RequestOptions): ApiPromise&lt;GetLifecyclePolicyResponse, Operations.GetLifecyclePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details for the specified image lifecycle policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getLifecyclePolicy({ lifecyclePolicyArn: "some example string" });
  // TODO: Handle 'response' of type GetLifecyclePolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetLifecyclePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getLifecyclePolicy({ lifecyclePolicyArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetLifecyclePolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>lifecyclePolicyArn</code> | <code>string</code> | Specifies the Amazon Resource Name (ARN) of the image lifecycle policy resource to get. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getLifecyclePolicy(request)`

- **OnSuccess**: <code>[GetLifecyclePolicyResponse](src/models/get-lifecycle-policy-response.ts)</code>
- **OnError**: throws <code>[Operations.GetLifecyclePolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getLifecyclePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetLifecyclePolicyResponse, Operations.GetLifecyclePolicyError&gt;</code>, with `result.value` of type <code>[GetLifecyclePolicyResponse](src/models/get-lifecycle-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMarketplaceResource(request?: Operations.GetMarketplaceResourceRequestParams, options?: RequestOptions): ApiPromise&lt;GetMarketplaceResourceResponse, Operations.GetMarketplaceResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Verifies the subscription and performs resource dependency checks on the requested Amazon Web Services Marketplace resource. The caller must be entitled to the resource. For Amazon Web Services Marketplace components, the response contains fields to download the components and their artifacts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getMarketplaceResource();
  // TODO: Handle 'response' of type GetMarketplaceResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetMarketplaceResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getMarketplaceResource().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMarketplaceResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetMarketplaceResourceRequest](src/models/get-marketplace-resource-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getMarketplaceResource(request)`

- **OnSuccess**: <code>[GetMarketplaceResourceResponse](src/models/get-marketplace-resource-response.ts)</code>
- **OnError**: throws <code>[Operations.GetMarketplaceResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getMarketplaceResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMarketplaceResourceResponse, Operations.GetMarketplaceResourceError&gt;</code>, with `result.value` of type <code>[GetMarketplaceResourceResponse](src/models/get-marketplace-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getWorkflow(request: Operations.GetWorkflowRequest, options?: RequestOptions): ApiPromise&lt;GetWorkflowResponse, Operations.GetWorkflowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a workflow resource object.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getWorkflow({ workflowBuildVersionArn: "some example string" });
  // TODO: Handle 'response' of type GetWorkflowResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetWorkflowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getWorkflow({ workflowBuildVersionArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetWorkflowResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowBuildVersionArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the workflow resource that you want to get. You can specify a build version ARN, or a version ARN with or without wildcards (x) in its version segments. Image Builder resolves version and wildcard ARNs to the most recent matching build version. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getWorkflow(request)`

- **OnSuccess**: <code>[GetWorkflowResponse](src/models/get-workflow-response.ts)</code>
- **OnError**: throws <code>[Operations.GetWorkflowError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getWorkflow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetWorkflowResponse, Operations.GetWorkflowError&gt;</code>, with `result.value` of type <code>[GetWorkflowResponse](src/models/get-workflow-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>importDiskImage(request?: Operations.ImportDiskImageRequestParams, options?: RequestOptions): ApiPromise&lt;ImportDiskImageResponse, Operations.ImportDiskImageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Imports a Windows operating system image from a verified Microsoft ISO disk file. The following disk images are supported: Windows 11 Enterprise The response returns as soon as Image Builder creates the new image resource in the PENDING state. The conversion from ISO file to AMI then runs asynchronously on an EC2 instance that Image Builder launches with the specified infrastructure configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.importDiskImage({
    body: {
      name: "my-example-imported-image",
      semanticVersion: "1.0.0",
      platform: "Windows",
      osVersion: "Microsoft Windows 11",
      infrastructureConfigurationArn:
        "arn:aws:imagebuilder:us-west-2:111122223333:infrastructure-configuration/my-example-infrastructure",
      uri: "s3://amzn-s3-demo-bucket/Win11_23H2_English_x64.iso",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE12345",
    },
  });
  // TODO: Handle 'response' of type ImportDiskImageResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ImportDiskImageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .importDiskImage({
    body: {
      name: "my-example-imported-image",
      semanticVersion: "1.0.0",
      platform: "Windows",
      osVersion: "Microsoft Windows 11",
      infrastructureConfigurationArn:
        "arn:aws:imagebuilder:us-west-2:111122223333:infrastructure-configuration/my-example-infrastructure",
      uri: "s3://amzn-s3-demo-bucket/Win11_23H2_English_x64.iso",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE12345",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ImportDiskImageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ImportDiskImageRequest](src/models/import-disk-image-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.importDiskImage(request)`

- **OnSuccess**: <code>[ImportDiskImageResponse](src/models/import-disk-image-response.ts)</code>
- **OnError**: throws <code>[Operations.ImportDiskImageError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.importDiskImage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ImportDiskImageResponse, Operations.ImportDiskImageError&gt;</code>, with `result.value` of type <code>[ImportDiskImageResponse](src/models/import-disk-image-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLifecycleExecutionResources(request?: Operations.ListLifecycleExecutionResourcesRequestParams, options?: RequestOptions): ApiPromise&lt;ListLifecycleExecutionResourcesResponse, Operations.ListLifecycleExecutionResourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists resources that the runtime instance of the image lifecycle identified for lifecycle actions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listLifecycleExecutionResources({
    body: { lifecycleExecutionId: "lce-401aefc3-a829-46f6-8fc2-91497988a503" },
  });
  // TODO: Handle 'response' of type ListLifecycleExecutionResourcesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListLifecycleExecutionResourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listLifecycleExecutionResources({
    body: { lifecycleExecutionId: "lce-401aefc3-a829-46f6-8fc2-91497988a503" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListLifecycleExecutionResourcesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListLifecycleExecutionResourcesRequest](src/models/list-lifecycle-execution-resources-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listLifecycleExecutionResources(request)`

- **OnSuccess**: <code>[ListLifecycleExecutionResourcesResponse](src/models/list-lifecycle-execution-resources-response.ts)</code>
- **OnError**: throws <code>[Operations.ListLifecycleExecutionResourcesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listLifecycleExecutionResources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListLifecycleExecutionResourcesResponse, Operations.ListLifecycleExecutionResourcesError&gt;</code>, with `result.value` of type <code>[ListLifecycleExecutionResourcesResponse](src/models/list-lifecycle-execution-resources-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLifecycleExecutions(request?: Operations.ListLifecycleExecutionsRequestParams, options?: RequestOptions): ApiPromise&lt;ListLifecycleExecutionsResponse, Operations.ListLifecycleExecutionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the lifecycle runtime history for the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listLifecycleExecutions({
    body: { resourceArn: "arn:aws:imagebuilder:us-west-2:111122223333:image/my-example-recipe/1.0.0/1" },
  });
  // TODO: Handle 'response' of type ListLifecycleExecutionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListLifecycleExecutionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listLifecycleExecutions({
    body: { resourceArn: "arn:aws:imagebuilder:us-west-2:111122223333:image/my-example-recipe/1.0.0/1" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListLifecycleExecutionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListLifecycleExecutionsRequest](src/models/list-lifecycle-executions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listLifecycleExecutions(request)`

- **OnSuccess**: <code>[ListLifecycleExecutionsResponse](src/models/list-lifecycle-executions-response.ts)</code>
- **OnError**: throws <code>[Operations.ListLifecycleExecutionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listLifecycleExecutions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListLifecycleExecutionsResponse, Operations.ListLifecycleExecutionsError&gt;</code>, with `result.value` of type <code>[ListLifecycleExecutionsResponse](src/models/list-lifecycle-executions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLifecyclePolicies(request?: Operations.ListLifecyclePoliciesRequestParams, options?: RequestOptions): ApiPromise&lt;ListLifecyclePoliciesResponse, Operations.ListLifecyclePoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of lifecycle policies in your Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listLifecyclePolicies({
    body: { filters: [{ name: "status", values: ["ENABLED"] }] },
  });
  // TODO: Handle 'response' of type ListLifecyclePoliciesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListLifecyclePoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listLifecyclePolicies({ body: { filters: [{ name: "status", values: ["ENABLED"] }] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListLifecyclePoliciesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListLifecyclePoliciesRequest](src/models/list-lifecycle-policies-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listLifecyclePolicies(request)`

- **OnSuccess**: <code>[ListLifecyclePoliciesResponse](src/models/list-lifecycle-policies-response.ts)</code>
- **OnError**: throws <code>[Operations.ListLifecyclePoliciesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listLifecyclePolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListLifecyclePoliciesResponse, Operations.ListLifecyclePoliciesError&gt;</code>, with `result.value` of type <code>[ListLifecyclePoliciesResponse](src/models/list-lifecycle-policies-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWaitingWorkflowSteps(request?: Operations.ListWaitingWorkflowStepsRequestParams, options?: RequestOptions): ApiPromise&lt;ListWaitingWorkflowStepsResponse, Operations.ListWaitingWorkflowStepsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the workflow steps in your Amazon Web Services account that have paused at a WaitForAction step, and are waiting for you to respond. To send a response, call SendWorkflowStepAction.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listWaitingWorkflowSteps({ body: { maxResults: 25 } });
  // TODO: Handle 'response' of type ListWaitingWorkflowStepsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListWaitingWorkflowStepsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listWaitingWorkflowSteps({ body: { maxResults: 25 } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListWaitingWorkflowStepsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListWaitingWorkflowStepsRequest](src/models/list-waiting-workflow-steps-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listWaitingWorkflowSteps(request)`

- **OnSuccess**: <code>[ListWaitingWorkflowStepsResponse](src/models/list-waiting-workflow-steps-response.ts)</code>
- **OnError**: throws <code>[Operations.ListWaitingWorkflowStepsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listWaitingWorkflowSteps(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListWaitingWorkflowStepsResponse, Operations.ListWaitingWorkflowStepsError&gt;</code>, with `result.value` of type <code>[ListWaitingWorkflowStepsResponse](src/models/list-waiting-workflow-steps-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWorkflowBuildVersions(request?: Operations.ListWorkflowBuildVersionsRequestParams, options?: RequestOptions): ApiPromise&lt;ListWorkflowBuildVersionsResponse, Operations.ListWorkflowBuildVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of build versions for a specific workflow resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listWorkflowBuildVersions({
    body: {
      workflowVersionArn:
        "arn:aws:imagebuilder:us-west-2:111122223333:workflow/build/my-example-workflow/1.0.0",
    },
  });
  // TODO: Handle 'response' of type ListWorkflowBuildVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListWorkflowBuildVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listWorkflowBuildVersions({
    body: {
      workflowVersionArn:
        "arn:aws:imagebuilder:us-west-2:111122223333:workflow/build/my-example-workflow/1.0.0",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListWorkflowBuildVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListWorkflowBuildVersionsRequest](src/models/list-workflow-build-versions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listWorkflowBuildVersions(request)`

- **OnSuccess**: <code>[ListWorkflowBuildVersionsResponse](src/models/list-workflow-build-versions-response.ts)</code>
- **OnError**: throws <code>[Operations.ListWorkflowBuildVersionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listWorkflowBuildVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListWorkflowBuildVersionsResponse, Operations.ListWorkflowBuildVersionsError&gt;</code>, with `result.value` of type <code>[ListWorkflowBuildVersionsResponse](src/models/list-workflow-build-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWorkflows(request?: Operations.ListWorkflowsRequestParams, options?: RequestOptions): ApiPromise&lt;ListWorkflowsResponse, Operations.ListWorkflowsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists workflow versions based on filtering parameters. To list the build versions of a specific workflow version, call ListWorkflowBuildVersions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listWorkflows({
    body: { owner: OwnerEc2ImageBuilderOperationsApi.Self },
  });
  // TODO: Handle 'response' of type ListWorkflowsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListWorkflowsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listWorkflows({ body: { owner: OwnerEc2ImageBuilderOperationsApi.Self } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListWorkflowsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListWorkflowsRequest](src/models/list-workflows-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listWorkflows(request)`

- **OnSuccess**: <code>[ListWorkflowsResponse](src/models/list-workflows-response.ts)</code>
- **OnError**: throws <code>[Operations.ListWorkflowsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listWorkflows(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListWorkflowsResponse, Operations.ListWorkflowsError&gt;</code>, with `result.value` of type <code>[ListWorkflowsResponse](src/models/list-workflows-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retryImage(request?: Operations.RetryImageRequestParams, options?: RequestOptions): ApiPromise&lt;RetryImageResponse, Operations.RetryImageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retries a failed or canceled image build without rebuilding the phases that already completed. The image re-runs asynchronously in place: the same build version returns to the test or distribution phase where it failed and continues from there. No new image build version is created. Retry is only supported for AMI-based images.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.retryImage({
    body: {
      imageBuildVersionArn: "arn:aws:imagebuilder:us-west-2:111122223333:image/my-example-recipe/1.0.0/1",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLEfffff",
    },
  });
  // TODO: Handle 'response' of type RetryImageResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.RetryImageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .retryImage({
    body: {
      imageBuildVersionArn: "arn:aws:imagebuilder:us-west-2:111122223333:image/my-example-recipe/1.0.0/1",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLEfffff",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RetryImageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RetryImageRequest](src/models/retry-image-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.retryImage(request)`

- **OnSuccess**: <code>[RetryImageResponse](src/models/retry-image-response.ts)</code>
- **OnError**: throws <code>[Operations.RetryImageError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.retryImage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RetryImageResponse, Operations.RetryImageError&gt;</code>, with `result.value` of type <code>[RetryImageResponse](src/models/retry-image-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sendWorkflowStepAction(request?: Operations.SendWorkflowStepActionRequestParams, options?: RequestOptions): ApiPromise&lt;SendWorkflowStepActionResponse, Operations.SendWorkflowStepActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends an action to a workflow step that has paused at a WaitForAction step, so that image creation can continue. To find the steps that are waiting for an action, call ListWaitingWorkflowSteps.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.sendWorkflowStepAction({
    body: {
      stepExecutionId: "step-8eb24d7a-036e-46b5-94a3-90a5d8b5ac4a",
      imageBuildVersionArn:
        "arn:aws:imagebuilder:us-west-2:111122223333:image/my-example-wait-recipe/1.0.0/1",
      action: Action.Stop,
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE67890",
    },
  });
  // TODO: Handle 'response' of type SendWorkflowStepActionResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.SendWorkflowStepActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .sendWorkflowStepAction({
    body: {
      stepExecutionId: "step-8eb24d7a-036e-46b5-94a3-90a5d8b5ac4a",
      imageBuildVersionArn:
        "arn:aws:imagebuilder:us-west-2:111122223333:image/my-example-wait-recipe/1.0.0/1",
      action: Action.Stop,
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE67890",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SendWorkflowStepActionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SendWorkflowStepActionRequest](src/models/send-workflow-step-action-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.sendWorkflowStepAction(request)`

- **OnSuccess**: <code>[SendWorkflowStepActionResponse](src/models/send-workflow-step-action-response.ts)</code>
- **OnError**: throws <code>[Operations.SendWorkflowStepActionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.sendWorkflowStepAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SendWorkflowStepActionResponse, Operations.SendWorkflowStepActionError&gt;</code>, with `result.value` of type <code>[SendWorkflowStepActionResponse](src/models/send-workflow-step-action-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startResourceStateUpdate(request?: Operations.StartResourceStateUpdateRequestParams, options?: RequestOptions): ApiPromise&lt;StartResourceStateUpdateResponse, Operations.StartResourceStateUpdateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Begins an ad-hoc state change for the specified image build version. This is a one-time operation - if you schedule the update, it runs only once. If the request includes underlying resources, or schedules the update far enough in the future, Image Builder runs the update as an asynchronous lifecycle execution and returns its identifier. Otherwise, for target states other than DELETED, the state change applies immediately. If a request that starts a lifecycle execution arrives while the image already has one in progress, Image Builder rejects it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startResourceStateUpdate({
    body: {
      resourceArn: "arn:aws:imagebuilder:us-west-2:111122223333:image/my-example-recipe/1.0.0/1",
      state: { status: StatusResourceState.Deprecated },
      executionRole: "arn:aws:iam::111122223333:role/my-example-state-update-role",
      includeResources: { amis: true },
      updateAt: new Date(Date.UTC(2026, 8, 11, 21, 20, 0)),
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE24680",
    },
  });
  // TODO: Handle 'response' of type StartResourceStateUpdateResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartResourceStateUpdateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startResourceStateUpdate({
    body: {
      resourceArn: "arn:aws:imagebuilder:us-west-2:111122223333:image/my-example-recipe/1.0.0/1",
      state: { status: StatusResourceState.Deprecated },
      executionRole: "arn:aws:iam::111122223333:role/my-example-state-update-role",
      includeResources: { amis: true },
      updateAt: new Date(Date.UTC(2026, 8, 11, 21, 20, 0)),
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE24680",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartResourceStateUpdateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[StartResourceStateUpdateRequest](src/models/start-resource-state-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startResourceStateUpdate(request)`

- **OnSuccess**: <code>[StartResourceStateUpdateResponse](src/models/start-resource-state-update-response.ts)</code>
- **OnError**: throws <code>[Operations.StartResourceStateUpdateError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startResourceStateUpdate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartResourceStateUpdateResponse, Operations.StartResourceStateUpdateError&gt;</code>, with `result.value` of type <code>[StartResourceStateUpdateResponse](src/models/start-resource-state-update-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateLifecyclePolicy(request?: Operations.UpdateLifecyclePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateLifecyclePolicyResponse, Operations.UpdateLifecyclePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified lifecycle policy. The request replaces the existing policy configuration rather than merging changes, so re-specify every setting that you want to keep. The resourceType must match the existing policy's value.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateLifecyclePolicy({
    body: {
      lifecyclePolicyArn: "arn:aws:imagebuilder:us-west-2:111122223333:lifecycle-policy/my-example-policy",
      description: "Deletes AMI images and their snapshots after 12 months, retaining the 3 most recent",
      status: StatusUpdateLifecyclePolicyRequest.Enabled,
      executionRole: "arn:aws:iam::111122223333:role/my-example-lifecycle-role",
      resourceType: ResourceTypeUpdateLifecyclePolicyRequest.AmiImage,
      policyDetails: [
        {
          action: {
            type: TypeEc2ImageBuilderOperationsApi.Delete,
            includeResources: { amis: true, snapshots: true },
          },
          filter: {
            type: TypeLifecyclePolicyDetailFilter.Age,
            value: 12,
            unit: Unit.Months,
            retainAtLeast: 3,
          },
        },
      ],
      resourceSelection: { tagMap: { environment: "production" } },
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLEaaaaa",
    },
  });
  // TODO: Handle 'response' of type UpdateLifecyclePolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateLifecyclePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateLifecyclePolicy({
    body: {
      lifecyclePolicyArn: "arn:aws:imagebuilder:us-west-2:111122223333:lifecycle-policy/my-example-policy",
      description: "Deletes AMI images and their snapshots after 12 months, retaining the 3 most recent",
      status: StatusUpdateLifecyclePolicyRequest.Enabled,
      executionRole: "arn:aws:iam::111122223333:role/my-example-lifecycle-role",
      resourceType: ResourceTypeUpdateLifecyclePolicyRequest.AmiImage,
      policyDetails: [
        {
          action: {
            type: TypeEc2ImageBuilderOperationsApi.Delete,
            includeResources: { amis: true, snapshots: true },
          },
          filter: {
            type: TypeLifecyclePolicyDetailFilter.Age,
            value: 12,
            unit: Unit.Months,
            retainAtLeast: 3,
          },
        },
      ],
      resourceSelection: { tagMap: { environment: "production" } },
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLEaaaaa",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateLifecyclePolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateLifecyclePolicyRequest](src/models/update-lifecycle-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateLifecyclePolicy(request)`

- **OnSuccess**: <code>[UpdateLifecyclePolicyResponse](src/models/update-lifecycle-policy-response.ts)</code>
- **OnError**: throws <code>[Operations.UpdateLifecyclePolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateLifecyclePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateLifecyclePolicyResponse, Operations.UpdateLifecyclePolicyError&gt;</code>, with `result.value` of type <code>[UpdateLifecyclePolicyResponse](src/models/update-lifecycle-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Putcomponentpolicy

> Source: [Putcomponentpolicy](src/resources/putcomponentpolicy.ts)

<details>
<summary><code>putComponentPolicy(request?: Putcomponentpolicy.PutComponentPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;PutComponentPolicyResponse, Putcomponentpolicy.PutComponentPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Applies a policy to a component. The preferred way to share resources is with the RAM API CreateResourceShare. If you use the PutComponentPolicy operation instead, you must also call the RAM API PromoteResourceShareCreatedFromPolicy. Otherwise, the resource isn't visible to the principals that it's shared with.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.putcomponentpolicy.putComponentPolicy({
    body: {
      componentArn: "arn:aws:imagebuilder:us-west-2:111122223333:component/my-shared-component/1.0.0/1",
      policy:
        '{"Version": "2012-10-17", "Statement": [{"Effect": "Allow", "Principal": {"AWS": "arn:aws:iam::444455556666:root"}, "Action": ["imagebuilder:GetComponent", "imagebuilder:ListComponents"], "Resource": ["arn:aws:imagebuilder:us-west-2:111122223333:component/my-shared-component/1.0.0/1"]}]}',
    },
  });
  // TODO: Handle 'response' of type PutComponentPolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Putcomponentpolicy.PutComponentPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.putcomponentpolicy
  .putComponentPolicy({
    body: {
      componentArn: "arn:aws:imagebuilder:us-west-2:111122223333:component/my-shared-component/1.0.0/1",
      policy:
        '{"Version": "2012-10-17", "Statement": [{"Effect": "Allow", "Principal": {"AWS": "arn:aws:iam::444455556666:root"}, "Action": ["imagebuilder:GetComponent", "imagebuilder:ListComponents"], "Resource": ["arn:aws:imagebuilder:us-west-2:111122223333:component/my-shared-component/1.0.0/1"]}]}',
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutComponentPolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PutComponentPolicyRequest](src/models/put-component-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.putcomponentpolicy.putComponentPolicy(request)`

- **OnSuccess**: <code>[PutComponentPolicyResponse](src/models/put-component-policy-response.ts)</code>
- **OnError**: throws <code>[Putcomponentpolicy.PutComponentPolicyError](src/resources/putcomponentpolicy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.putcomponentpolicy.putComponentPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutComponentPolicyResponse, Putcomponentpolicy.PutComponentPolicyError&gt;</code>, with `result.value` of type <code>[PutComponentPolicyResponse](src/models/put-component-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Putcontainerrecipepolicy

> Source: [Putcontainerrecipepolicy](src/resources/putcontainerrecipepolicy.ts)

<details>
<summary><code>putContainerRecipePolicy(request?: Putcontainerrecipepolicy.PutContainerRecipePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;PutContainerRecipePolicyResponse, Putcontainerrecipepolicy.PutContainerRecipePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Applies a policy to a container recipe. The preferred way to share resources is with the RAM API CreateResourceShare. If you use the PutContainerRecipePolicy operation instead, you must also call the RAM API PromoteResourceShareCreatedFromPolicy. Otherwise, the resource isn't visible to the principals that it's shared with.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.putcontainerrecipepolicy.putContainerRecipePolicy({
    body: {
      containerRecipeArn:
        "arn:aws:imagebuilder:us-west-2:111122223333:container-recipe/my-example-container-recipe-shared/1.0.0",
      policy:
        '{"Version": "2012-10-17", "Statement": [{"Sid": "AllowSharedAccountContainerRecipeAccess", "Effect": "Allow", "Principal": {"AWS": "arn:aws:iam::444455556666:root"}, "Action": ["imagebuilder:GetContainerRecipe", "imagebuilder:ListContainerRecipes"], "Resource": "arn:aws:imagebuilder:us-west-2:111122223333:container-recipe/my-example-container-recipe-shared/1.0.0"}]}',
    },
  });
  // TODO: Handle 'response' of type PutContainerRecipePolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Putcontainerrecipepolicy.PutContainerRecipePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.putcontainerrecipepolicy
  .putContainerRecipePolicy({
    body: {
      containerRecipeArn:
        "arn:aws:imagebuilder:us-west-2:111122223333:container-recipe/my-example-container-recipe-shared/1.0.0",
      policy:
        '{"Version": "2012-10-17", "Statement": [{"Sid": "AllowSharedAccountContainerRecipeAccess", "Effect": "Allow", "Principal": {"AWS": "arn:aws:iam::444455556666:root"}, "Action": ["imagebuilder:GetContainerRecipe", "imagebuilder:ListContainerRecipes"], "Resource": "arn:aws:imagebuilder:us-west-2:111122223333:container-recipe/my-example-container-recipe-shared/1.0.0"}]}',
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutContainerRecipePolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PutContainerRecipePolicyRequest](src/models/put-container-recipe-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.putcontainerrecipepolicy.putContainerRecipePolicy(request)`

- **OnSuccess**: <code>[PutContainerRecipePolicyResponse](src/models/put-container-recipe-policy-response.ts)</code>
- **OnError**: throws <code>[Putcontainerrecipepolicy.PutContainerRecipePolicyError](src/resources/putcontainerrecipepolicy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.putcontainerrecipepolicy.putContainerRecipePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutContainerRecipePolicyResponse, Putcontainerrecipepolicy.PutContainerRecipePolicyError&gt;</code>, with `result.value` of type <code>[PutContainerRecipePolicyResponse](src/models/put-container-recipe-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Putimagepolicy

> Source: [Putimagepolicy](src/resources/putimagepolicy.ts)

<details>
<summary><code>putImagePolicy(request?: Putimagepolicy.PutImagePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;PutImagePolicyResponse, Putimagepolicy.PutImagePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Applies a policy to an image. The preferred way to share resources is with the RAM API CreateResourceShare. If you use the PutImagePolicy operation instead, you must also call the RAM API PromoteResourceShareCreatedFromPolicy. Otherwise, the resource isn't visible to the principals that it's shared with.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.putimagepolicy.putImagePolicy({
    body: {
      imageArn: "arn:aws:imagebuilder:us-west-2:111122223333:image/my-example-recipe/1.0.0/1",
      policy:
        '{"Version": "2012-10-17", "Statement": [{"Effect": "Allow", "Principal": {"AWS": "arn:aws:iam::444455556666:root"}, "Action": ["imagebuilder:GetImage", "imagebuilder:ListImages"], "Resource": ["arn:aws:imagebuilder:us-west-2:111122223333:image/my-example-recipe/1.0.0/1"]}]}',
    },
  });
  // TODO: Handle 'response' of type PutImagePolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Putimagepolicy.PutImagePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.putimagepolicy
  .putImagePolicy({
    body: {
      imageArn: "arn:aws:imagebuilder:us-west-2:111122223333:image/my-example-recipe/1.0.0/1",
      policy:
        '{"Version": "2012-10-17", "Statement": [{"Effect": "Allow", "Principal": {"AWS": "arn:aws:iam::444455556666:root"}, "Action": ["imagebuilder:GetImage", "imagebuilder:ListImages"], "Resource": ["arn:aws:imagebuilder:us-west-2:111122223333:image/my-example-recipe/1.0.0/1"]}]}',
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutImagePolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PutImagePolicyRequest](src/models/put-image-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.putimagepolicy.putImagePolicy(request)`

- **OnSuccess**: <code>[PutImagePolicyResponse](src/models/put-image-policy-response.ts)</code>
- **OnError**: throws <code>[Putimagepolicy.PutImagePolicyError](src/resources/putimagepolicy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.putimagepolicy.putImagePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutImagePolicyResponse, Putimagepolicy.PutImagePolicyError&gt;</code>, with `result.value` of type <code>[PutImagePolicyResponse](src/models/put-image-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Putimagerecipepolicy

> Source: [Putimagerecipepolicy](src/resources/putimagerecipepolicy.ts)

<details>
<summary><code>putImageRecipePolicy(request?: Putimagerecipepolicy.PutImageRecipePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;PutImageRecipePolicyResponse, Putimagerecipepolicy.PutImageRecipePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Applies a policy to an image recipe. The preferred way to share resources is with the RAM API CreateResourceShare. If you use the PutImageRecipePolicy operation instead, you must also call the RAM API PromoteResourceShareCreatedFromPolicy. Otherwise, the resource isn't visible to the principals that it's shared with.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.putimagerecipepolicy.putImageRecipePolicy({
    body: {
      imageRecipeArn: "arn:aws:imagebuilder:us-west-2:111122223333:image-recipe/my-example-recipe/1.0.0",
      policy:
        '{"Version": "2012-10-17", "Statement": [{"Effect": "Allow", "Principal": {"AWS": "arn:aws:iam::444455556666:root"}, "Action": ["imagebuilder:GetImageRecipe", "imagebuilder:ListImageRecipes"], "Resource": "arn:aws:imagebuilder:us-west-2:111122223333:image-recipe/my-example-recipe/1.0.0"}]}',
    },
  });
  // TODO: Handle 'response' of type PutImageRecipePolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Putimagerecipepolicy.PutImageRecipePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.putimagerecipepolicy
  .putImageRecipePolicy({
    body: {
      imageRecipeArn: "arn:aws:imagebuilder:us-west-2:111122223333:image-recipe/my-example-recipe/1.0.0",
      policy:
        '{"Version": "2012-10-17", "Statement": [{"Effect": "Allow", "Principal": {"AWS": "arn:aws:iam::444455556666:root"}, "Action": ["imagebuilder:GetImageRecipe", "imagebuilder:ListImageRecipes"], "Resource": "arn:aws:imagebuilder:us-west-2:111122223333:image-recipe/my-example-recipe/1.0.0"}]}',
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutImageRecipePolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PutImageRecipePolicyRequest](src/models/put-image-recipe-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.putimagerecipepolicy.putImageRecipePolicy(request)`

- **OnSuccess**: <code>[PutImageRecipePolicyResponse](src/models/put-image-recipe-policy-response.ts)</code>
- **OnError**: throws <code>[Putimagerecipepolicy.PutImageRecipePolicyError](src/resources/putimagerecipepolicy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.putimagerecipepolicy.putImageRecipePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutImageRecipePolicyResponse, Putimagerecipepolicy.PutImageRecipePolicyError&gt;</code>, with `result.value` of type <code>[PutImageRecipePolicyResponse](src/models/put-image-recipe-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Startimagepipelineexecution

> Source: [Startimagepipelineexecution](src/resources/startimagepipelineexecution.ts)

<details>
<summary><code>startImagePipelineExecution(request?: Startimagepipelineexecution.StartImagePipelineExecutionRequestParams, options?: RequestOptions): ApiPromise&lt;StartImagePipelineExecutionResponse, Startimagepipelineexecution.StartImagePipelineExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Manually triggers a pipeline to create an image. You can start a build this way whether the pipeline is enabled or disabled. The response returns as soon as Image Builder creates the new image resource and queues the build. Use the returned imageBuildVersionArn with GetImage to track build progress.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.startimagepipelineexecution.startImagePipelineExecution({
    body: {
      imagePipelineArn: "arn:aws:imagebuilder:us-west-2:111122223333:image-pipeline/my-example-pipeline",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE66666",
    },
  });
  // TODO: Handle 'response' of type StartImagePipelineExecutionResponse
} catch (err) {
  // TODO: Handle 'err' of type Startimagepipelineexecution.StartImagePipelineExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.startimagepipelineexecution
  .startImagePipelineExecution({
    body: {
      imagePipelineArn: "arn:aws:imagebuilder:us-west-2:111122223333:image-pipeline/my-example-pipeline",
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE66666",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartImagePipelineExecutionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[StartImagePipelineExecutionRequest](src/models/start-image-pipeline-execution-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.startimagepipelineexecution.startImagePipelineExecution(request)`

- **OnSuccess**: <code>[StartImagePipelineExecutionResponse](src/models/start-image-pipeline-execution-response.ts)</code>
- **OnError**: throws <code>[Startimagepipelineexecution.StartImagePipelineExecutionError](src/resources/startimagepipelineexecution.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.startimagepipelineexecution.startImagePipelineExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartImagePipelineExecutionResponse, Startimagepipelineexecution.StartImagePipelineExecutionError&gt;</code>, with `result.value` of type <code>[StartImagePipelineExecutionResponse](src/models/start-image-pipeline-execution-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the list of tags for the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource whose tags you want to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a tag to a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({
    resourceArn: "some example string",
    body: { tags: { Environment: "Production", CostCenter: "12345" } },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .tagResource({
    resourceArn: "some example string",
    body: { tags: { Environment: "Production", CostCenter: "12345" } },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource that you want to tag. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a tag from a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource that you want to untag. |
| <code>tagKeys</code> | <code>string[]</code> | The tag keys to remove from the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Updatedistributionconfiguration

> Source: [Updatedistributionconfiguration](src/resources/updatedistributionconfiguration.ts)

<details>
<summary><code>updateDistributionConfiguration(request?: Updatedistributionconfiguration.UpdateDistributionConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateDistributionConfigurationResponse, Updatedistributionconfiguration.UpdateDistributionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a distribution configuration. Distribution configurations define and configure the outputs for your images, including the target Regions, accounts, and settings for each Region. This operation doesn't support selective updates. The request replaces the stored configuration, so include every setting that you want to keep.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.updatedistributionconfiguration.updateDistributionConfiguration({
    body: {
      distributionConfigurationArn:
        "arn:aws:imagebuilder:us-west-2:111122223333:distribution-configuration/my-example-distribution",
      distributions: [
        {
          region: "us-west-2",
          amiDistributionConfiguration: { name: "my-example-image-{{ imagebuilder:buildDate }}" },
        },
      ],
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLEccccc",
    },
  });
  // TODO: Handle 'response' of type UpdateDistributionConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Updatedistributionconfiguration.UpdateDistributionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.updatedistributionconfiguration
  .updateDistributionConfiguration({
    body: {
      distributionConfigurationArn:
        "arn:aws:imagebuilder:us-west-2:111122223333:distribution-configuration/my-example-distribution",
      distributions: [
        {
          region: "us-west-2",
          amiDistributionConfiguration: { name: "my-example-image-{{ imagebuilder:buildDate }}" },
        },
      ],
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLEccccc",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateDistributionConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateDistributionConfigurationRequest](src/models/update-distribution-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.updatedistributionconfiguration.updateDistributionConfiguration(request)`

- **OnSuccess**: <code>[UpdateDistributionConfigurationResponse](src/models/update-distribution-configuration-response.ts)</code>
- **OnError**: throws <code>[Updatedistributionconfiguration.UpdateDistributionConfigurationError](src/resources/updatedistributionconfiguration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.updatedistributionconfiguration.updateDistributionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateDistributionConfigurationResponse, Updatedistributionconfiguration.UpdateDistributionConfigurationError&gt;</code>, with `result.value` of type <code>[UpdateDistributionConfigurationResponse](src/models/update-distribution-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Updateimagepipeline

> Source: [Updateimagepipeline](src/resources/updateimagepipeline.ts)

<details>
<summary><code>updateImagePipeline(request?: Updateimagepipeline.UpdateImagePipelineRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateImagePipelineResponse, Updateimagepipeline.UpdateImagePipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an image pipeline. Use image pipelines to automate the creation and distribution of images. You must specify exactly one recipe for your image, using either a containerRecipeArn or an imageRecipeArn. The recipe must be the same type, image or container, as the pipeline's current recipe. UpdateImagePipeline does not support selective updates. The request replaces the pipeline's entire configuration, so include every setting that you want to keep. Any optional property that you omit is removed or reset to its default.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.updateimagepipeline.updateImagePipeline({
    body: {
      imagePipelineArn: "arn:aws:imagebuilder:us-west-2:111122223333:image-pipeline/my-example-pipeline",
      imageRecipeArn: "arn:aws:imagebuilder:us-west-2:111122223333:image-recipe/my-example-recipe/1.0.0",
      infrastructureConfigurationArn:
        "arn:aws:imagebuilder:us-west-2:111122223333:infrastructure-configuration/my-example-infrastructure",
      schedule: {
        scheduleExpression: "cron(0 6 * * ? *)",
        pipelineExecutionStartCondition:
          PipelineExecutionStartCondition.ExpressionMatchAndDependencyUpdatesAvailable,
      },
      status: StatusEc2ImageBuilderUpdateimagepipelineApi.Enabled,
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLEddddd",
    },
  });
  // TODO: Handle 'response' of type UpdateImagePipelineResponse
} catch (err) {
  // TODO: Handle 'err' of type Updateimagepipeline.UpdateImagePipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.updateimagepipeline
  .updateImagePipeline({
    body: {
      imagePipelineArn: "arn:aws:imagebuilder:us-west-2:111122223333:image-pipeline/my-example-pipeline",
      imageRecipeArn: "arn:aws:imagebuilder:us-west-2:111122223333:image-recipe/my-example-recipe/1.0.0",
      infrastructureConfigurationArn:
        "arn:aws:imagebuilder:us-west-2:111122223333:infrastructure-configuration/my-example-infrastructure",
      schedule: {
        scheduleExpression: "cron(0 6 * * ? *)",
        pipelineExecutionStartCondition:
          PipelineExecutionStartCondition.ExpressionMatchAndDependencyUpdatesAvailable,
      },
      status: StatusEc2ImageBuilderUpdateimagepipelineApi.Enabled,
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLEddddd",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateImagePipelineResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateImagePipelineRequest](src/models/update-image-pipeline-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.updateimagepipeline.updateImagePipeline(request)`

- **OnSuccess**: <code>[UpdateImagePipelineResponse](src/models/update-image-pipeline-response.ts)</code>
- **OnError**: throws <code>[Updateimagepipeline.UpdateImagePipelineError](src/resources/updateimagepipeline.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.updateimagepipeline.updateImagePipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateImagePipelineResponse, Updateimagepipeline.UpdateImagePipelineError&gt;</code>, with `result.value` of type <code>[UpdateImagePipelineResponse](src/models/update-image-pipeline-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Updateinfrastructureconfiguration

> Source: [Updateinfrastructureconfiguration](src/resources/updateinfrastructureconfiguration.ts)

<details>
<summary><code>updateInfrastructureConfiguration(request?: Updateinfrastructureconfiguration.UpdateInfrastructureConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateInfrastructureConfigurationResponse, Updateinfrastructureconfiguration.UpdateInfrastructureConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an infrastructure configuration. An infrastructure configuration defines the environment in which Image Builder builds and tests your image. This operation doesn't support selective updates. The request replaces the configuration, so include every setting that you want to keep. Omitted optional properties are cleared.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.updateinfrastructureconfiguration.updateInfrastructureConfiguration({
    body: {
      infrastructureConfigurationArn:
        "arn:aws:imagebuilder:us-west-2:111122223333:infrastructure-configuration/my-example-infrastructure",
      description: "An infrastructure configuration for Amazon Linux builds",
      instanceTypes: ["t3.large", "t3.xlarge"],
      instanceProfileName: "EC2InstanceProfileForImageBuilder",
      terminateInstanceOnFailure: false,
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLEbbbbb",
    },
  });
  // TODO: Handle 'response' of type UpdateInfrastructureConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Updateinfrastructureconfiguration.UpdateInfrastructureConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.updateinfrastructureconfiguration
  .updateInfrastructureConfiguration({
    body: {
      infrastructureConfigurationArn:
        "arn:aws:imagebuilder:us-west-2:111122223333:infrastructure-configuration/my-example-infrastructure",
      description: "An infrastructure configuration for Amazon Linux builds",
      instanceTypes: ["t3.large", "t3.xlarge"],
      instanceProfileName: "EC2InstanceProfileForImageBuilder",
      terminateInstanceOnFailure: false,
      clientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLEbbbbb",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateInfrastructureConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateInfrastructureConfigurationRequest](src/models/update-infrastructure-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.updateinfrastructureconfiguration.updateInfrastructureConfiguration(request)`

- **OnSuccess**: <code>[UpdateInfrastructureConfigurationResponse](src/models/update-infrastructure-configuration-response.ts)</code>
- **OnError**: throws <code>[Updateinfrastructureconfiguration.UpdateInfrastructureConfigurationError](src/resources/updateinfrastructureconfiguration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.updateinfrastructureconfiguration.updateInfrastructureConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateInfrastructureConfigurationResponse, Updateinfrastructureconfiguration.UpdateInfrastructureConfigurationError&gt;</code>, with `result.value` of type <code>[UpdateInfrastructureConfigurationResponse](src/models/update-infrastructure-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2ImageBuilderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

