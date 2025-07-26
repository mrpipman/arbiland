# PredictProbabilityRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**match** | [**PredictProbabilityRequestMatch**](PredictProbabilityRequestMatch.md) |  | 
**features** | [**PredictProbabilityRequestFeatures**](PredictProbabilityRequestFeatures.md) |  | 

## Example

```python
from arbiboard_sdk.models.predict_probability_request import PredictProbabilityRequest

# TODO update the JSON string below
json = "{}"
# create an instance of PredictProbabilityRequest from a JSON string
predict_probability_request_instance = PredictProbabilityRequest.from_json(json)
# print the JSON string representation of the object
print(PredictProbabilityRequest.to_json())

# convert the object into a dict
predict_probability_request_dict = predict_probability_request_instance.to_dict()
# create an instance of PredictProbabilityRequest from a dict
predict_probability_request_from_dict = PredictProbabilityRequest.from_dict(predict_probability_request_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


